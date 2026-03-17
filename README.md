# Event Management Module

Fullstack event management module with a NestJS backend (TypeScript, class-validator, BullMQ + Redis) and a Next.js frontend (TypeScript + Tailwind CSS). Supports event listing with pagination, search and date filters, event details pages, and a modal registration flow with client-side validation and background job processing.

## Tech stack

- **Backend**
  - NestJS (Node.js, TypeScript)
  - class-validator / class-transformer
  - BullMQ / bull + Redis
- **Frontend**
  - Next.js (App Router)
  - TypeScript
  - Tailwind CSS
  - zod (client-side validation)

---

## Project structure

```text
.
├── backend-api/      # NestJS REST API for events and registrations
└── frontend/         # Next.js frontend (Next + TS + Tailwind)
```

- `backend-api/src/events`
  - `events.data.ts` – in-memory list of events (acts as a “DB”)
  - `events.service.ts` – filtering, pagination, and business logic
  - `events.controller.ts` – routes: `/events`, `/events/:id`, `/events/:id/register`
  - `registration.processor.ts` – BullMQ worker for processing registrations
- `frontend/src/app/events`
  - `page.tsx` – `/events` page (list, pagination, search, date filters)
  - `[id]/page.tsx` – `/events/[id]` page (details + Register button)
  - `[id]/register-modal.tsx` – modal registration form
  - `api.ts` – small API helpers for frontend (fetch events / event)
  - `types.ts` – shared TS types for events module
  - `validation.ts` – zod schema and form type for registration
- `frontend/src/lib`
  - `api.ts` – base URL for backend API
  - `date.ts` – date formatting helper used by UI

---

## How to run locally

### 1. Clone repo

```bash
git clone git@github.com:<your-username>/event-management-module.git
cd event-management-module
```

### 2. Start backend (NestJS + Redis)

#### 2.1. Install dependencies

```bash
cd backend-api
npm install
```

#### 2.2. Run Redis (Docker)

```bash
docker run --name events-redis -p 6379:6379 redis
```

Або будь-який інший спосіб підняти Redis локально, головне – щоб він був доступний за `localhost:6379`.

#### 2.3. Start NestJS in dev mode

```bash
cd backend-api
npm run start:dev
```

Backend буде доступний на `http://localhost:4000`.

### 3. Start frontend (Next.js)

#### 3.1. Install dependencies

```bash
cd frontend
npm install
```

#### 3.2. Configure API base URL

Створи файл `.env.local` в `frontend`:

```bash
NEXT_PUBLIC_API_BASE=http://localhost:4000
```

#### 3.3. Run dev server

```bash
cd frontend
npm run dev
```

Frontend буде доступний на `http://localhost:3000`.

---

## Backend API

### GET `/events`

Повертає список подій з пагінацією, пошуком та фільтрацією за датою.

**Query params:**

- `page` – page number (default: `1`)
- `limit` – page size (default: `10`)
- `search` – case-insensitive search by `title`
- `dateFrom` – filter events with `date >= dateFrom` (ISO 8601)
- `dateTo` – filter events with `date <= dateTo` (ISO 8601)

**Response:**

```json
{
  "data": [
    {
      "id": "1",
      "title": "JavaScript Meetup",
      "date": "2026-04-10T18:00:00.000Z",
      "location": "Kyiv",
      "shortDescription": "..."
    }
  ],
  "total": 3,
  "page": 1,
  "limit": 10,
  "totalPages": 1
}
```

### GET `/events/:id`

Повертає повну інформацію про подію.

**Response 200:**

```json
{
  "id": "1",
  "title": "JavaScript Meetup",
  "date": "2026-04-10T18:00:00.000Z",
  "location": "Kyiv",
  "shortDescription": "...",
  "description": "..."
}
```

**Response 404:** якщо подію не знайдено.

### POST `/events/:id/register`

Приймає реєстрацію на подію і додає задачу в BullMQ-чергу.

**Path params:**

- `id` – event id.

**Body:**

```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "phone": "+380111111111"
}
```

**Validation (class-validator):**

- `fullName` – required, non-empty string
- `email` – required, valid email
- `phone` – required, non-empty string

**Success response (201):**

```json
{
  "success": true,
  "message": "Registration successful",
  "eventId": "1"
}
```

Успішна реєстрація додає job до черги `registrations` з полями `eventId`, `fullName`, `email`, `phone`. Worker (`RegistrationProcessor`) логуватиме обробку задачі в консоль і має retry-політику.

---

## Frontend behavior

### `/events`

- Отримує дані з backend API (`GET /events`).
- Відображає:
  - `title`, `date`, `location`, `shortDescription` для кожної події.
- Підтримує:
  - пагінацію (`page`);
  - пошук за назвою (`search`);
  - фільтрацію за датами (`dateFrom`, `dateTo`).
- Стан:
  - **loading** – через `Suspense` fallback;
  - **empty** – окреме повідомлення, якщо подій немає;
  - **error** – дружнє повідомлення при збої запиту.

### `/events/[id]`

- Відкривається при кліку на подію зі списку.
- Показує детальну інформацію.
- Містить кнопку `Register`, яка відкриває модальне вікно з формою реєстрації.

### Registration modal

- Поля: `Full name`, `Email`, `Phone`.
- Валідація (zod):
  - всі поля обовʼязкові;
  - `email` – валідний формат.
- При успішному запиті `POST /events/:id/register` показує повідомлення про успіх.
- При помилці показує текст помилки (з бекенду або загальний).

---

## Notes

- Дані про події зберігаються в `backend-api/src/events/events.data.ts` як статичний масив (TS-константа).
- Реєстрації зберігаються в памʼяті сервісу і додаються в Redis-чергу для фонового опрацювання.
- CORS увімкнено для роботи фронтенду з localhost (`http://localhost:3000`).

