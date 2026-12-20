// Локальний бекенд Meetly для заняття 01–03.
// Запуск: npm run server. Під час кожного запуску дані скидаються до server/db.seed.json.
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const jsonServer = require("json-server");

const PORT = 3001;
const seedPath = path.join(__dirname, "db.seed.json");
const dbPath = path.join(__dirname, "db.json");
fs.copyFileSync(seedPath, dbPath);

const app = jsonServer.create();
const router = jsonServer.router(dbPath);
const db = router.db;

app.use(jsonServer.defaults({ static: path.join(__dirname, "..", "public"), logger: true }));
app.use(jsonServer.bodyParser);
// Невелика затримка, щоб було видно стан завантаження
app.use((req, res, next) => setTimeout(next, 400));

const CATEGORY_IDS = ["frontend", "backend", "ai", "devops", "design", "career"];
const SORTS = ["date", "-date", "price", "-price"];
const MEETUP_FIELDS = ["title", "description", "category", "format", "city", "address", "link", "date", "time", "durationMin", "price", "capacity", "speaker", "tags"];
const REGISTRATION_FIELDS = ["name", "email", "tickets"];

const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "Europe/Kyiv" });
const isOwn = (meetup) => !meetup.id.startsWith("m-");
const withOwn = (meetup) => ({ ...meetup, isOwn: isOwn(meetup) });
const str = (v) => (typeof v === "string" ? v.trim() : "");
const isInt = (v, min, max) => Number.isInteger(v) && v >= min && v <= max;

function validationError(res, errors) {
  const first = Object.values(errors)[0][0];
  return res.status(400).json({ message: errors.unknown ? first : "Перевірте поля форми", errors });
}

function unknownFields(body, allowed) {
  const extra = Object.keys(body).filter((key) => !allowed.includes(key));
  return extra.length ? { [extra[0]]: [`Unknown field: ${extra[0]}`], unknown: true } : null;
}

function validateMeetup(m) {
  const e = {};
  const add = (field, text) => (e[field] = [text]);
  const title = str(m.title);
  if (title.length < 5 || title.length > 100) add("title", "Назва — від 5 до 100 символів");
  const description = str(m.description);
  if (description.length < 20 || description.length > 1000) add("description", "Опис — від 20 до 1000 символів");
  if (!CATEGORY_IDS.includes(m.category)) add("category", "Оберіть категорію");
  if (m.format !== "online" && m.format !== "offline") add("format", "Оберіть формат");
  if (m.format === "offline") {
    const city = str(m.city);
    if (city.length < 2 || city.length > 50) add("city", "Вкажіть місто");
    const address = str(m.address);
    if (address.length < 5 || address.length > 120) add("address", "Вкажіть адресу");
  }
  if (m.format === "online" && !/^https:\/\/\S+\.\S+/.test(str(m.link))) add("link", "Вкажіть посилання на трансляцію");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(str(m.date)) || m.date < today()) add("date", "Дата не може бути в минулому");
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(str(m.time))) add("time", "Час у форматі ГГ:ХХ");
  if (!isInt(m.durationMin, 30, 480)) add("durationMin", "Тривалість — від 30 до 480 хвилин");
  if (!isInt(m.price, 0, 10000)) add("price", "Ціна — ціле число від 0 до 10000");
  if (!isInt(m.capacity, 1, 1000)) add("capacity", "Кількість місць — від 1 до 1000");
  const speaker = m.speaker ?? {};
  if (str(speaker.name).length < 2 || str(speaker.name).length > 60) add("speaker.name", "Вкажіть імʼя спікера");
  if (str(speaker.role).length < 2 || str(speaker.role).length > 60) add("speaker.role", "Вкажіть роль спікера");
  const tags = m.tags ?? [];
  if (!Array.isArray(tags) || tags.length > 5 || tags.some((t) => str(t).length < 2 || str(t).length > 20)) add("tags", "До 5 тегів");
  return Object.keys(e).length ? e : null;
}

function normalizeMeetup(m) {
  const offline = m.format === "offline";
  return {
    title: str(m.title),
    description: str(m.description),
    category: m.category,
    format: m.format,
    city: offline ? str(m.city) : null,
    address: offline ? str(m.address) : null,
    link: offline ? null : str(m.link),
    date: m.date,
    time: m.time,
    durationMin: m.durationMin,
    price: m.price,
    capacity: m.capacity,
    speaker: { name: str(m.speaker.name), role: str(m.speaker.role), avatar: m.speaker.avatar ?? null },
    tags: (m.tags ?? []).map(str),
  };
}

function titleTaken(title, exceptId) {
  const lower = title.toLowerCase();
  return db.get("meetups").value().some((m) => m.id !== exceptId && m.title.toLowerCase() === lower);
}

app.get("/health", (req, res) => res.json({ status: "ok" }));

app.get("/categories", (req, res) => res.json(db.get("categories").value()));

app.get("/meetups", (req, res) => {
  const q = req.query;
  if (Object.values(q).some(Array.isArray)) {
    return res.status(400).json({ message: "Параметр запиту не може повторюватися" });
  }
  const errors = {};
  const page = q.page ? Number(q.page) : 1;
  const perPage = q.perPage ? Number(q.perPage) : 6;
  const sort = q.sort || "date";
  if (!isInt(page, 1, 100000)) errors.page = ["Сторінка — ціле число від 1"];
  if (!isInt(perPage, 1, 24)) errors.perPage = ["Кількість на сторінці — ціле число від 1 до 24"];
  if (!SORTS.includes(sort)) errors.sort = ["Сортування: date, -date, price або -price"];
  if (q.format && !["online", "offline"].includes(q.format)) errors.format = ["Формат: online або offline"];
  if (Object.keys(errors).length) return validationError(res, errors);

  const search = (q.search || "").trim().toLowerCase();
  let items = db.get("meetups").value().filter((m) =>
    (!search || m.title.toLowerCase().includes(search)) &&
    (!q.category || m.category === q.category) &&
    (!q.format || m.format === q.format),
  );
  const key = sort.replace("-", "");
  const dir = sort.startsWith("-") ? -1 : 1;
  items = [...items].sort((a, b) => {
    const av = key === "date" ? `${a.date} ${a.time}` : a.price;
    const bv = key === "date" ? `${b.date} ${b.time}` : b.price;
    if (av < bv) return -dir;
    if (av > bv) return dir;
    return a.id < b.id ? -1 : 1;
  });
  const totalItems = items.length;
  const totalPages = Math.ceil(totalItems / perPage);
  const meetups = items.slice((page - 1) * perPage, page * perPage).map(withOwn);
  res.json({ meetups, page, perPage, totalItems, totalPages });
});

app.get("/meetups/:id", (req, res) => {
  const meetup = db.get("meetups").find({ id: req.params.id }).value();
  if (!meetup) return res.status(404).json({ message: "Мітап не знайдено" });
  res.json(withOwn(meetup));
});

app.post("/meetups", (req, res) => {
  const body = req.body ?? {};
  const unknown = unknownFields(body, MEETUP_FIELDS);
  if (unknown) return validationError(res, unknown);
  const errors = validateMeetup(body);
  if (errors) return validationError(res, errors);
  if (titleTaken(str(body.title))) return res.status(409).json({ message: "Мітап з такою назвою вже існує" });
  const meetup = {
    id: crypto.randomUUID(),
    ...normalizeMeetup(body),
    seatsLeft: body.capacity,
    coverImage: "/images/covers/default.webp",
    createdAt: new Date().toISOString(),
  };
  meetup.speaker.avatar = null;
  db.get("meetups").push(meetup).write();
  res.status(201).json(withOwn(meetup));
});

app.patch("/meetups/:id", (req, res) => {
  const current = db.get("meetups").find({ id: req.params.id }).value();
  if (!current) return res.status(404).json({ message: "Мітап не знайдено" });
  if (!isOwn(current)) return res.status(403).json({ message: "Змінювати можна лише власні мітапи" });
  const body = req.body ?? {};
  const unknown = unknownFields(body, MEETUP_FIELDS);
  if (unknown) return validationError(res, unknown);
  const merged = { ...current, ...body, speaker: { ...current.speaker, ...(body.speaker ?? {}) } };
  const errors = validateMeetup(merged) ?? {};
  const registered = current.capacity - current.seatsLeft;
  if (!errors.capacity && merged.capacity < registered) errors.capacity = ["Місць не може бути менше, ніж уже зареєстровано"];
  if (Object.keys(errors).length) return validationError(res, errors);
  if (titleTaken(str(merged.title), current.id)) return res.status(409).json({ message: "Мітап з такою назвою вже існує" });
  const updated = { ...current, ...normalizeMeetup(merged), seatsLeft: merged.capacity - registered };
  updated.speaker.avatar = current.speaker.avatar;
  db.get("meetups").find({ id: current.id }).assign(updated).write();
  res.json(withOwn(updated));
});

app.delete("/meetups/:id", (req, res) => {
  const current = db.get("meetups").find({ id: req.params.id }).value();
  if (!current) return res.status(404).json({ message: "Мітап не знайдено" });
  if (!isOwn(current)) return res.status(403).json({ message: "Змінювати можна лише власні мітапи" });
  db.get("meetups").remove({ id: current.id }).write();
  db.get("registrations").remove({ meetupId: current.id }).write();
  res.status(204).end();
});

app.post("/meetups/:id/registrations", (req, res) => {
  const meetup = db.get("meetups").find({ id: req.params.id }).value();
  if (!meetup) return res.status(404).json({ message: "Мітап не знайдено" });
  const body = req.body ?? {};
  const unknown = unknownFields(body, REGISTRATION_FIELDS);
  if (unknown) return validationError(res, unknown);
  const e = {};
  const name = str(body.name);
  if (name.length < 2 || name.length > 50) e.name = ["Імʼя — від 2 до 50 символів"];
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str(body.email))) e.email = ["Вкажіть коректний email"];
  if (!isInt(body.tickets, 1, 5)) e.tickets = ["Від 1 до 5 квитків"];
  if (Object.keys(e).length) return validationError(res, e);
  if (meetup.date < today()) return res.status(409).json({ message: "Цей мітап уже відбувся" });
  if (meetup.seatsLeft === 0) return res.status(409).json({ message: "Місць немає" });
  if (body.tickets > meetup.seatsLeft) return res.status(409).json({ message: `Залишилось лише ${meetup.seatsLeft} місць` });
  const registration = { id: crypto.randomUUID(), meetupId: meetup.id, name, email: str(body.email), tickets: body.tickets, createdAt: new Date().toISOString() };
  const seatsLeft = meetup.seatsLeft - body.tickets;
  db.get("registrations").push(registration).write();
  db.get("meetups").find({ id: meetup.id }).assign({ seatsLeft }).write();
  res.status(201).json({ registration, seatsLeft });
});

app.use((req, res) => res.status(404).json({ message: "Not found" }));

app.listen(PORT, () => {
  console.log(`Meetly API: http://localhost:${PORT} (дані скинуто до server/db.seed.json)`);
});
