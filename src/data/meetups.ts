import type { Category, Meetup } from "@/types/meetup";

export const categories: Category[] = [
  { id: "frontend", name: "Frontend" },
  { id: "backend", name: "Backend" },
  { id: "ai", name: "AI / ML" },
  { id: "devops", name: "DevOps" },
  { id: "design", name: "Дизайн" },
];

export const meetups: Meetup[] = [
  {
    id: "m-01",
    title: "React 19 на практиці: Actions і нові хуки",
    description:
      "Розберемо Form Actions, useActionState і useOptimistic на живому прикладі. Покажемо, як нові API спрощують роботу з формами й запитами.",
    category: "frontend",
    date: "2027-03-04",
    city: "Онлайн",
    coverImage: "/images/covers/m-01.webp",
  },
  {
    id: "m-02",
    title: "TypeScript без болю: типи, які допомагають",
    description:
      "Як описувати дані так, щоб редактор ловив помилки замість вас. Union-типи, узагальнення й службові типи на прикладах з реальних проєктів.",
    category: "frontend",
    date: "2027-03-11",
    city: "Київ",
    coverImage: "/images/covers/m-02.webp",
  },
  {
    id: "m-03",
    title: "LLM у продукті: від прототипу до продакшну",
    description:
      "Чому демо з чат-ботом працює, а продукт — ні. Говоримо про оцінювання відповідей, вартість запитів і захист від галюцинацій.",
    category: "ai",
    date: "2027-03-18",
    city: "Львів",
    coverImage: "/images/covers/m-03.webp",
  },
  {
    id: "m-04",
    title: "Node.js і черги: як не втратити жодного повідомлення",
    description:
      "Черги повідомлень на практиці: повторні спроби, ідемпотентність і моніторинг. Наприкінці — розбір типових аварій.",
    category: "backend",
    date: "2027-03-20",
    city: "Онлайн",
    coverImage: "/images/covers/m-04.webp",
  },
  {
    id: "m-05",
    title: "Docker для фронтендера за один вечір",
    description:
      "Збираємо образ для вебзастосунку, налаштовуємо docker compose і запускаємо проєкт однією командою.",
    category: "devops",
    date: "2027-04-01",
    city: "Онлайн",
    coverImage: "/images/covers/m-05.webp",
  },
  {
    id: "m-06",
    title: "Next.js App Router: серверні компоненти без магії",
    description:
      "Що рендериться на сервері, а що в браузері, і чому це важливо. Розбираємо маршрути, лейаути й отримання даних.",
    category: "frontend",
    date: "2027-04-08",
    city: "Дніпро",
    coverImage: "/images/covers/m-06.webp",
  },
  {
    id: "m-07",
    title: "Промпт-інженерія для розробників",
    description:
      "Як писати запити до моделей, які дають стабільний результат. Структура промпту, приклади й перевірка відповідей у коді.",
    category: "ai",
    date: "2027-04-10",
    city: "Онлайн",
    coverImage: "/images/covers/m-07.webp",
  },
  {
    id: "m-08",
    title: "PostgreSQL: індекси, які справді працюють",
    description:
      "Читаємо план запиту, обираємо тип індексу й прискорюємо повільні запити на живій базі.",
    category: "backend",
    date: "2027-04-15",
    city: "Київ",
    coverImage: "/images/covers/m-08.webp",
  },
  {
    id: "m-09",
    title: "CI/CD на GitHub Actions: від push до продакшну",
    description:
      "Налаштовуємо перевірки, збірку й деплой для вебзастосунку. Секрети, кеш залежностей і захист гілок.",
    category: "devops",
    date: "2027-04-22",
    city: "Одеса",
    coverImage: "/images/covers/m-09.webp",
  },
  {
    id: "m-10",
    title: "Доступність вебзастосунків: чек-лист на кожен день",
    description:
      "Клавіатура, контраст, підписи полів і читачі екрана. Перевіряємо реальний інтерфейс і виправляємо помилки разом.",
    category: "frontend",
    date: "2027-04-29",
    city: "Онлайн",
    coverImage: "/images/covers/m-10.webp",
  },
  {
    id: "m-11",
    title: "Векторні бази даних і RAG простими словами",
    description:
      "Як навчити модель відповідати за вашими документами. Ембединги, пошук схожих фрагментів і типові пастки.",
    category: "ai",
    date: "2027-05-06",
    city: "Київ",
    coverImage: "/images/covers/m-11.webp",
  },
  {
    id: "m-12",
    title: "REST чи GraphQL: як обрати API для проєкту",
    description:
      "Порівнюємо підходи на одному застосунку: кешування, помилки, версіонування й зручність для фронтенду.",
    category: "backend",
    date: "2027-05-08",
    city: "Онлайн",
    coverImage: "/images/covers/m-12.webp",
  },
];
