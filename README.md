# Shop Drones — backend

Бекенд магазину дронів і тепловізорів.

## Запуск

```bash
npm ci
cp .env.example .env
```

У `.env` вставити посилання на базу (`DATABASE_URL`). Базу можна створити командою `npx create-db@latest`.

```bash
npm run db:migrate
npm run dev
```

Перевірка: http://localhost:3000/api/health

## Команди

- `npm run dev` — запуск сервера
- `npm run typecheck` — перевірка типів
- `npm run check` — перевірка Biome
- `npm run db:migrate` — застосувати міграції
