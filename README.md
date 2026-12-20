# BrokR

BrokR is a broker comparison website. Visitors can browse brokers, read reviews, compare fees, read blog posts and contact the team. Brokers, blog posts, newsletter sign-ups and contact messages are stored in MySQL.

## Tech

- Next.js 14 (App Router) + TypeScript
- Bootstrap 5 + custom SCSS in `public/scss`
- MySQL (driver: `mysql2`)

## Local setup

1. Install packages:

```bash
npm install --legacy-peer-deps
```

2. Create a MySQL database, then copy `.env.example` to `.env` and fill in the values:

```
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=brokr
```

3. Start the dev server:

```bash
npm run dev
```

Open http://localhost:3000.

The app creates the tables and loads starter data the first time it connects. If the database is not set, the site still opens with built-in starter data, but forms return an error. Check `GET /api/health/` to see the database status.

## Deploy to Hostinger

See [DEPLOY.md](DEPLOY.md).
