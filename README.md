# Форум Ветеранів України / Veterans Forum Ukraine

Повнофункціональна веб-платформа для ветеранів України — місце підтримки, обміну досвідом та отримання допомоги.

---

## Встановлення та запуск (Українська)

### Вимоги

- Node.js 18+
- MongoDB (локальний або Atlas)
- npm 9+

### Кроки налаштування

1. **Клонуйте репозиторій**
   ```bash
   git clone <repo-url>
   cd veterans-forum
   ```

2. **Встановіть залежності**
   ```bash
   npm run install:all
   ```
   Або вручну:
   ```bash
   npm install
   cd server && npm install
   cd ../client && npm install
   ```

3. **Налаштуйте змінні оточення**
   ```bash
   cp .env.example server/.env
   ```
   Відредагуйте `server/.env`:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/veterans-forum
   JWT_SECRET=your-super-secret-jwt-key-change-this
   NODE_ENV=development
   ```

4. **Запустіть MongoDB** (якщо локально)
   ```bash
   mongod
   ```

5. **Запустіть додаток (обидва сервери)**
   ```bash
   npm run dev
   ```

   Або окремо:
   ```bash
   # Термінал 1 — бекенд
   npm run dev:server

   # Термінал 2 — фронтенд
   npm run dev:client
   ```

6. **Відкрийте в браузері**
   - Фронтенд: http://localhost:5173
   - API: http://localhost:5000/api

### Перша ініціалізація

При першому підключенні до MongoDB автоматично заповнюються категорії форуму. Це відбувається один раз.

---

## Setup and Installation (English)

### Requirements

- Node.js 18+
- MongoDB (local or Atlas)
- npm 9+

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd veterans-forum
   ```

2. **Install all dependencies**
   ```bash
   npm run install:all
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example server/.env
   ```
   Edit `server/.env`:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/veterans-forum
   JWT_SECRET=your-super-secret-jwt-key-change-this
   NODE_ENV=development
   ```

4. **Start MongoDB** (if running locally)
   ```bash
   mongod
   ```

5. **Start the application**
   ```bash
   npm run dev
   ```

6. **Open in browser**
   - Frontend: http://localhost:5173
   - API: http://localhost:5000/api

---

## Структура проекту / Project Structure

```
veterans-forum/
├── package.json              # Root (scripts + concurrently)
├── .env.example              # Environment variables template
├── server/                   # Express + TypeScript backend
│   ├── src/
│   │   ├── index.ts          # Express app entry point
│   │   ├── config/db.ts      # MongoDB connection + seed
│   │   ├── models/           # Mongoose models
│   │   ├── middleware/auth.ts # JWT middleware
│   │   ├── controllers/      # Route handlers
│   │   └── routes/           # Express routes
└── client/                   # React + TypeScript + Vite frontend
    ├── src/
    │   ├── App.tsx            # Router + protected routes
    │   ├── context/           # Auth context
    │   ├── services/api.ts    # Axios instance
    │   ├── components/        # Navbar, Footer, PostCard, etc.
    │   └── pages/             # All page components
```

---

## API Endpoints

### Auth
- `POST /api/auth/register` — Register new user
- `POST /api/auth/login` — Login
- `GET /api/auth/me` — Get current user (protected)

### Posts
- `GET /api/posts` — Get posts (supports `?page=`, `?limit=`, `?category=`, `?search=`)
- `GET /api/posts/:id` — Get single post
- `POST /api/posts` — Create post (protected)
- `PUT /api/posts/:id` — Update post (protected, author/admin)
- `DELETE /api/posts/:id` — Delete post (protected, author/admin)

### Comments
- `GET /api/comments/post/:postId` — Get comments for a post
- `POST /api/comments/post/:postId` — Create comment (protected)
- `DELETE /api/comments/:id` — Delete comment (protected, author/admin)

### Categories
- `GET /api/categories` — Get all categories
- `GET /api/categories/:slug` — Get category by slug

---

## Технології / Tech Stack

**Backend**
- Express.js + TypeScript
- MongoDB + Mongoose
- JWT Authentication
- bcryptjs password hashing
- express-validator

**Frontend**
- React 18 + TypeScript
- Vite (dev server + bundler)
- React Router v6
- Axios
- Custom CSS (no UI library)

---

## Ліцензія / License

MIT — вільне використання та модифікація.

---

🇺🇦 Слава Україні! Героям слава!
