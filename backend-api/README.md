## Backend API – Events module

Невеликий REST API для модуля подій. Реалізовано на **NestJS + TypeScript** з валідацією через **class-validator** та обробкою реєстрацій у фоні через **BullMQ (Redis)**.

### Стек

- **NestJS** (REST API)
- **TypeScript**
- **class-validator / class-transformer**
- **@nestjs/bullmq + bull + ioredis** (черга реєстрацій)

### Запуск

#### 1. Підготувати залежності

```bash
cd backend-api
npm install
```

#### 2. Запустити Redis

Через Docker:

```bash
docker run --name events-redis -p 6379:6379 redis
```

Або будь-який інший варіант, головне щоб Redis був доступний за `localhost:6379`.

#### 3. Запустити бекенд

```bash
cd backend-api
npm run start:dev
```

За замовчуванням API буде доступне на `http://localhost:4000`.

### Ендпоінти

#### `GET /events`

Повертає список подій з пагінацією, пошуком та фільтрами дат.

- **Query параметри:**
  - `page` – номер сторінки, за замовчуванням `1`;
  - `limit` – кількість елементів на сторінці, за замовчуванням `10`;
  - `search` – пошук за назвою (регістронезалежний);
  - `dateFrom` – події з датою `>= dateFrom` (ISO 8601);
  - `dateTo` – події з датою `<= dateTo` (ISO 8601).

- **Відповідь:**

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

#### `GET /events/:id`

Повертає детальну інформацію про подію.

- **Параметри шляху:**
  - `id` – ідентифікатор події.

- **Відповідь 200:**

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

- **Відповідь 404:** якщо подію не знайдено.

#### `POST /events/:id/register`

Приймає реєстрацію на подію та ставить задачу в чергу Bull.

- **Параметри шляху:**
  - `id` – ідентифікатор події.

- **Тіло запиту:**

```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "phone": "+380111111111"
}
```

- **Валідація:**
  - `fullName` – обов’язковий непорожній рядок;
  - `email` – обов’язковий валідний email;
  - `phone` – обов’язковий непорожній рядок.

- **Відповідь 201:**

```json
{
  "success": true,
  "message": "Registration successful",
  "eventId": "1"
}
```

- **Помилки:**
  - `404 Not Found` – подія не знайдена;
  - `400 Bad Request` – помилки валідації;
  - інші коди – у випадку внутрішніх помилок.

### Черга реєстрацій (BullMQ)

При успішній реєстрації у чергу **`registrations`** додається job з полями:

```json
{
  "eventId": "1",
  "fullName": "John Doe",
  "email": "john@example.com",
  "phone": "+380111111111"
}
```

Обробник (`RegistrationProcessor`) логуватиме обробку задачі в консоль і налаштований на кілька спроб (retry) у разі помилки.

