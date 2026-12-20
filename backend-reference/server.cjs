// Еталонна реалізація Meetly API з авторизацією (специфікація в Notion).
// Не для продакшну: дані в памʼяті + JSON-файл, без rate limit і Swagger.
// Запуск: node server.cjs (порт 4000, PUBLIC_URL — адреса для зображень).
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const jsonServer = require("json-server");

const PORT = Number(process.env.PORT ?? 4000);
const PUBLIC_URL = process.env.PUBLIC_URL ?? `http://localhost:${PORT}`;
const SESSION_MAX_AGE = 2592000;
const seed = JSON.parse(fs.readFileSync(path.join(__dirname, "db.seed.json"), "utf8"));

const db = {
  categories: seed.categories,
  meetups: seed.meetups.map((m) => ({ ...m, ownerId: null, updatedAt: m.createdAt })),
  registrations: [],
  users: [],
  sessions: new Map(),
};

const app = jsonServer.create();
app.use(jsonServer.defaults({ static: path.join(__dirname, "public"), logger: true }));
app.use(jsonServer.bodyParser);

const CATEGORY_IDS = db.categories.map((c) => c.id);
const SORTS = ["date", "-date", "price", "-price"];
const MEETUP_FIELDS = ["title", "description", "category", "format", "city", "address", "link", "date", "time", "durationMin", "price", "capacity", "speaker", "tags"];
const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "Europe/Kyiv" });
const str = (v) => (typeof v === "string" ? v.trim() : "");
const isInt = (v, min, max) => Number.isInteger(v) && v >= min && v <= max;
const abs = (p) => (p && p.startsWith("/") ? `${PUBLIC_URL}${p}` : p);

// ---------- сесії ----------
function parseCookies(header = "") {
  return Object.fromEntries(header.split(";").map((p) => p.trim().split("=")).filter(([k]) => k).map(([k, ...v]) => [k, decodeURIComponent(v.join("="))]));
}
function currentUser(req) {
  const token = parseCookies(req.headers.cookie).session;
  const s = token && db.sessions.get(token);
  if (!s || s.expires < Date.now()) return null;
  return db.users.find((u) => u.id === s.userId) ?? null;
}
function startSession(res, user) {
  const token = crypto.randomBytes(32).toString("hex");
  db.sessions.set(token, { userId: user.id, expires: Date.now() + SESSION_MAX_AGE * 1000 });
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  res.setHeader("Set-Cookie", `session=${token}; Max-Age=${SESSION_MAX_AGE}; Path=/; HttpOnly; SameSite=Lax${secure}`);
}
const publicUser = (u) => ({ id: u.id, email: u.email, createdAt: u.createdAt, updatedAt: u.updatedAt });
const hash = (password, salt) => crypto.scryptSync(password, salt, 64).toString("hex");
function requireUser(req, res) {
  const user = currentUser(req);
  if (!user) res.status(401).json({ message: "Потрібна авторизація" });
  return user;
}

// ---------- представлення мітапу для конкретного користувача ----------
function ticketsOf(userId, meetupId) {
  return db.registrations.filter((r) => r.userId === userId && r.meetupId === meetupId).reduce((s, r) => s + r.tickets, 0);
}
function seatsLeftFor(meetup, user) {
  if (meetup.ownerId) return meetup.capacity - db.registrations.filter((r) => r.meetupId === meetup.id).reduce((s, r) => s + r.tickets, 0);
  return meetup.seatsLeft - (user ? ticketsOf(user.id, meetup.id) : 0);
}
function view(meetup, user) {
  const { ownerId, ...rest } = meetup;
  return {
    ...rest,
    seatsLeft: seatsLeftFor(meetup, user),
    coverImage: abs(meetup.coverImage),
    speaker: { ...meetup.speaker, avatar: abs(meetup.speaker.avatar) },
    isOwn: Boolean(user && ownerId === user.id),
  };
}
const visibleTo = (user) => db.meetups.filter((m) => m.ownerId === null || (user && m.ownerId === user.id));
const findVisible = (id, user) => visibleTo(user).find((m) => m.id === id);

// ---------- валідація (тексти — як у специфікації) ----------
function validationError(res, errors) {
  return res.status(400).json({ message: errors.unknown ? Object.values(errors)[0][0] : "Перевірте поля форми", errors });
}
function unknownFields(body, allowed) {
  const extra = Object.keys(body).filter((k) => !allowed.includes(k));
  return extra.length ? { [extra[0]]: [`Unknown field: ${extra[0]}`], unknown: true } : null;
}
function validateMeetup(m) {
  const e = {}; const add = (f, t) => (e[f] = [t]);
  const title = str(m.title); if (title.length < 5 || title.length > 100) add("title", "Назва — від 5 до 100 символів");
  const d = str(m.description); if (d.length < 20 || d.length > 1000) add("description", "Опис — від 20 до 1000 символів");
  if (!CATEGORY_IDS.includes(m.category)) add("category", "Оберіть категорію");
  if (m.format !== "online" && m.format !== "offline") add("format", "Оберіть формат");
  if (m.format === "offline") {
    if (str(m.city).length < 2 || str(m.city).length > 50) add("city", "Вкажіть місто");
    if (str(m.address).length < 5 || str(m.address).length > 120) add("address", "Вкажіть адресу");
  }
  if (m.format === "online" && !/^https:\/\/\S+\.\S+/.test(str(m.link))) add("link", "Вкажіть посилання на трансляцію");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(str(m.date)) || m.date < today()) add("date", "Дата не може бути в минулому");
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(str(m.time))) add("time", "Час у форматі ГГ:ХХ");
  if (!isInt(m.durationMin, 30, 480)) add("durationMin", "Тривалість — від 30 до 480 хвилин");
  if (!isInt(m.price, 0, 10000)) add("price", "Ціна — ціле число від 0 до 10000");
  if (!isInt(m.capacity, 1, 1000)) add("capacity", "Кількість місць — від 1 до 1000");
  const s = m.speaker ?? {};
  if (str(s.name).length < 2 || str(s.name).length > 60) add("speaker.name", "Вкажіть імʼя спікера");
  if (str(s.role).length < 2 || str(s.role).length > 60) add("speaker.role", "Вкажіть роль спікера");
  const tags = m.tags ?? [];
  if (!Array.isArray(tags) || tags.length > 5 || tags.some((t) => str(t).length < 2 || str(t).length > 20)) add("tags", "До 5 тегів");
  return Object.keys(e).length ? e : null;
}
function normalizeMeetup(m) {
  const off = m.format === "offline";
  return { title: str(m.title), description: str(m.description), category: m.category, format: m.format, city: off ? str(m.city) : null, address: off ? str(m.address) : null, link: off ? null : str(m.link), date: m.date, time: m.time, durationMin: m.durationMin, price: m.price, capacity: m.capacity, speaker: { name: str(m.speaker.name), role: str(m.speaker.role), avatar: m.speaker.avatar ?? null }, tags: (m.tags ?? []).map(str) };
}
const titleTaken = (title, user, exceptId) => visibleTo(user).some((m) => m.id !== exceptId && m.title.toLowerCase() === title.toLowerCase());

function listResponse(req, res, items, user) {
  const q = req.query;
  if (Object.values(q).some(Array.isArray)) return res.status(400).json({ message: "Параметр запиту не може повторюватися" });
  const errors = {};
  const page = q.page ? Number(q.page) : 1; const perPage = q.perPage ? Number(q.perPage) : 6; const sort = q.sort || "date";
  if (!isInt(page, 1, 100000)) errors.page = ["Сторінка — ціле число від 1"];
  if (!isInt(perPage, 1, 24)) errors.perPage = ["Кількість на сторінці — ціле число від 1 до 24"];
  if (!SORTS.includes(sort)) errors.sort = ["Сортування: date, -date, price або -price"];
  if (q.format && !["online", "offline"].includes(q.format)) errors.format = ["Формат: online або offline"];
  if (Object.keys(errors).length) return validationError(res, errors);
  const search = (q.search || "").trim().toLowerCase();
  const key = sort.replace("-", ""); const dir = sort.startsWith("-") ? -1 : 1;
  const filtered = items.filter((m) => (!search || m.title.toLowerCase().includes(search)) && (!q.category || m.category === q.category) && (!q.format || m.format === q.format))
    .sort((a, b) => { const av = key === "date" ? `${a.date} ${a.time}` : a.price; const bv = key === "date" ? `${b.date} ${b.time}` : b.price; return av < bv ? -dir : av > bv ? dir : a.id < b.id ? -1 : 1; });
  res.json({ meetups: filtered.slice((page - 1) * perPage, page * perPage).map((m) => view(m, user)), page, perPage, totalItems: filtered.length, totalPages: Math.ceil(filtered.length / perPage) });
}

// ---------- маршрути ----------
app.get("/health", (req, res) => res.json({ status: "ok" }));
app.get("/categories", (req, res) => res.json(db.categories));
app.get("/meetups", (req, res) => { const user = currentUser(req); listResponse(req, res, visibleTo(user), user); });
app.get("/meetups/:id", (req, res) => {
  const user = currentUser(req); const m = findVisible(req.params.id, user);
  if (!m) return res.status(404).json({ message: "Мітап не знайдено" });
  res.json(view(m, user));
});
app.post("/meetups", (req, res) => {
  const user = requireUser(req, res); if (!user) return;
  const body = req.body ?? {}; const unk = unknownFields(body, MEETUP_FIELDS); if (unk) return validationError(res, unk);
  const errors = validateMeetup(body); if (errors) return validationError(res, errors);
  if (titleTaken(str(body.title), user)) return res.status(409).json({ message: "Мітап з такою назвою вже існує" });
  const now = new Date().toISOString();
  const m = { id: crypto.randomUUID(), ...normalizeMeetup(body), seatsLeft: body.capacity, coverImage: "/images/covers/default.webp", createdAt: now, updatedAt: now, ownerId: user.id };
  m.speaker.avatar = null; db.meetups.push(m); res.status(201).json(view(m, user));
});
app.patch("/meetups/:id", (req, res) => {
  const user = requireUser(req, res); if (!user) return;
  const cur = findVisible(req.params.id, user); if (!cur) return res.status(404).json({ message: "Мітап не знайдено" });
  if (cur.ownerId !== user.id) return res.status(403).json({ message: "Змінювати можна лише власні мітапи" });
  const body = req.body ?? {}; const unk = unknownFields(body, MEETUP_FIELDS); if (unk) return validationError(res, unk);
  const merged = { ...cur, ...body, speaker: { ...cur.speaker, ...(body.speaker ?? {}) } };
  const errors = validateMeetup(merged) ?? {}; const registered = cur.capacity - seatsLeftFor(cur, user);
  if (!errors.capacity && merged.capacity < registered) errors.capacity = ["Місць не може бути менше, ніж уже зареєстровано"];
  if (Object.keys(errors).length) return validationError(res, errors);
  if (titleTaken(str(merged.title), user, cur.id)) return res.status(409).json({ message: "Мітап з такою назвою вже існує" });
  Object.assign(cur, normalizeMeetup(merged), { updatedAt: new Date().toISOString() }); cur.speaker.avatar = null;
  res.json(view(cur, user));
});
app.delete("/meetups/:id", (req, res) => {
  const user = requireUser(req, res); if (!user) return;
  const cur = findVisible(req.params.id, user); if (!cur) return res.status(404).json({ message: "Мітап не знайдено" });
  if (cur.ownerId !== user.id) return res.status(403).json({ message: "Змінювати можна лише власні мітапи" });
  db.meetups = db.meetups.filter((m) => m.id !== cur.id); db.registrations = db.registrations.filter((r) => r.meetupId !== cur.id);
  res.status(204).end();
});
app.post("/meetups/:id/registrations", (req, res) => {
  const user = currentUser(req); const m = findVisible(req.params.id, user);
  if (!m) return res.status(404).json({ message: "Мітап не знайдено" });
  const body = req.body ?? {}; const unk = unknownFields(body, ["name", "email", "tickets"]); if (unk) return validationError(res, unk);
  const e = {}; const name = str(body.name);
  if (name.length < 2 || name.length > 50) e.name = ["Імʼя — від 2 до 50 символів"];
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str(body.email))) e.email = ["Вкажіть коректний email"];
  if (!isInt(body.tickets, 1, 5)) e.tickets = ["Від 1 до 5 квитків"];
  if (Object.keys(e).length) return validationError(res, e);
  const left = seatsLeftFor(m, user);
  if (m.date < today()) return res.status(409).json({ message: "Цей мітап уже відбувся" });
  if (left === 0) return res.status(409).json({ message: "Місць немає" });
  if (body.tickets > left) return res.status(409).json({ message: `Залишилось лише ${left} місць` });
  const registration = { id: crypto.randomUUID(), meetupId: m.id, name, email: str(body.email), tickets: body.tickets, createdAt: new Date().toISOString() };
  if (user) db.registrations.push({ ...registration, userId: user.id });
  res.status(201).json({ registration, seatsLeft: left - body.tickets });
});

function authBody(req, res) {
  const body = req.body ?? {}; const unk = unknownFields(body, ["email", "password"]); if (unk) { validationError(res, unk); return null; }
  const e = {};
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str(body.email))) e.email = ["Вкажіть коректний email"];
  if (typeof body.password !== "string" || body.password.length < 8 || body.password.length > 64) e.password = ["Пароль — від 8 до 64 символів"];
  if (Object.keys(e).length) { validationError(res, e); return null; }
  return { email: str(body.email).toLowerCase(), password: body.password };
}
app.post("/auth/register", (req, res) => {
  const data = authBody(req, res); if (!data) return;
  if (db.users.some((u) => u.email === data.email)) return res.status(409).json({ message: "Цей email уже зареєстровано" });
  const now = new Date().toISOString(); const salt = crypto.randomBytes(16).toString("hex");
  const user = { id: crypto.randomUUID(), email: data.email, salt, hash: hash(data.password, salt), createdAt: now, updatedAt: now };
  db.users.push(user); startSession(res, user); res.status(201).json(publicUser(user));
});
app.post("/auth/login", (req, res) => {
  const body = req.body ?? {};
  const user = db.users.find((u) => u.email === str(body.email).toLowerCase());
  if (!user || typeof body.password !== "string" || hash(body.password, user.salt) !== user.hash) return res.status(401).json({ message: "Невірний email або пароль" });
  startSession(res, user); res.json(publicUser(user));
});
app.post("/auth/logout", (req, res) => {
  const token = parseCookies(req.headers.cookie).session; if (token) db.sessions.delete(token);
  res.setHeader("Set-Cookie", "session=; Max-Age=0; Path=/; HttpOnly; SameSite=Lax"); res.status(204).end();
});
app.get("/users/me", (req, res) => { const user = requireUser(req, res); if (user) res.json(publicUser(user)); });
app.get("/users/me/meetups", (req, res) => { const user = requireUser(req, res); if (user) listResponse(req, res, db.meetups.filter((m) => m.ownerId === user.id), user); });
app.get("/users/me/registrations", (req, res) => {
  const user = requireUser(req, res); if (!user) return;
  res.json(db.registrations.filter((r) => r.userId === user.id).map(({ userId, ...r }) => ({ ...r, meetup: view(db.meetups.find((m) => m.id === r.meetupId), user) })));
});
app.use((req, res) => res.status(404).json({ message: "Not found" }));
app.listen(PORT, () => console.log(`Meetly API (з авторизацією): ${PUBLIC_URL}`));
