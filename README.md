# Digital Newsroom

A merged, full-stack news platform combining the **Digital** front-end (React/TypeScript/Tailwind) with the **news-app** backend (Node/Express/TypeScript/PostgreSQL).

---

## What's included

| Feature | Details |
|---|---|
| Public front-end | Homepage hero grid, category pages, article pages (Digital app style) |
| Breaking news ticker | Auto-rotating ticker; articles marked as breaking are pinned |
| News server | Express API with PostgreSQL — all articles come from this server |
| Admin dashboard | Create/terminate/delete reporters, manage categories, toggle breaking news |
| Reporter dashboard | Upload articles, edit own articles, change password |
| Image upload | JPEG, PNG, WebP, GIF |
| **Video upload** | MP4, WebM, MOV — up to 500 MB |
| **Audio / voice recording upload** | MP3, WAV, OGG, M4A |
| **Breaking news flag** | Admin can mark/unmark any article as breaking from the articles table |
| **Categories** | 18 pre-seeded categories; admin can add/remove at runtime |
| JWT auth | httpOnly cookie, 8 h session, role-based access (admin / reporter) |
| Email credentials | Nodemailer sends login details to new reporters (falls back to console log) |

---

## Project structure

```
digital-newsroom/
├── server/          # Express + TypeScript API
│   ├── src/
│   │   ├── db/      # pool.ts, migrate.ts, seed.ts
│   │   ├── middleware/  # auth.ts, upload.ts, email.ts
│   │   ├── routes/  # auth.ts, news.ts, categories.ts, users.ts
│   │   ├── types/   # index.ts
│   │   └── index.ts
│   ├── .env.example
│   └── package.json
└── client/          # React + TypeScript + Tailwind front-end
    ├── src/
    │   ├── api/         # Axios service layer
    │   ├── components/  # Navbar, NewsCard, NewsForm, BreakingTicker
    │   ├── hooks/       # useAuth (AuthContext)
    │   ├── pages/       # HomePage, ArticlePage, CategoryPage, LoginPage
    │   │   └── dashboard/  # DashboardLayout + all dashboard pages
    │   ├── types/       # Shared TS types
    │   ├── App.tsx
    │   └── main.tsx
    └── package.json
```

---

## Quick start

### 1. Prerequisites

- Node.js 18+
- PostgreSQL 14+ running locally
- An SMTP account (optional — credentials print to console otherwise)

### 2. Database

```bash
createdb digital_newsroom
```

### 3. Server

```bash
cd server
npm install
cp .env.example .env
# Edit .env — fill DATABASE_URL, JWT_SECRET, admin credentials, SMTP (optional)

npm run db:migrate   # Creates tables
npm run db:seed      # Seeds 18 categories + admin account
npm run dev          # Starts API on http://localhost:5000
```

### 4. Client

```bash
cd client
npm install
npm run dev          # Starts app on http://localhost:5173
```

Vite proxies `/api` and `/uploads` to the backend automatically.

### 5. Log in

Go to `http://localhost:5173/login` and sign in with your `INITIAL_ADMIN_EMAIL` / `INITIAL_ADMIN_PASSWORD`.

---

## Key API endpoints

| Method | Path | Who | Purpose |
|---|---|---|---|
| POST | /api/auth/login | Public | Login |
| POST | /api/auth/logout | Auth | Logout |
| GET | /api/auth/me | Auth | Current user |
| PUT | /api/auth/change-password | Auth | Change password |
| GET | /api/categories | Public | List categories |
| POST | /api/categories | Admin | Add category |
| DELETE | /api/categories/:id | Admin | Delete category |
| GET | /api/news | Public | Feed (filter: category, breaking, page) |
| GET | /api/news/breaking | Public | Breaking news list |
| GET | /api/news/mine | Auth | Reporter's own articles |
| GET | /api/news/:id | Public | Single article |
| POST | /api/news | Auth | Create (multipart: image/video/audio) |
| PATCH | /api/news/:id | Auth | Update article |
| PATCH | /api/news/:id/breaking | Admin | Toggle breaking flag |
| DELETE | /api/news/:id | Auth | Delete (own / admin any) |
| GET | /api/users | Admin | List reporters |
| POST | /api/users | Admin | Create reporter (emails creds) |
| PATCH | /api/users/:id/terminate | Admin | Deactivate reporter |
| PATCH | /api/users/:id/reactivate | Admin | Reactivate reporter |
| DELETE | /api/users/:id | Admin | Permanently delete reporter |

---

## Production notes

- Set `NODE_ENV=production` — makes auth cookies `Secure` (requires HTTPS)
- Update `CLIENT_URL` in `server/.env` to your deployed front-end URL
- Move media uploads to S3 / Cloudflare R2 for scalable storage
- Add a CDN in front of the client build for best performance
