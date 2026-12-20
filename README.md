# TradeEdge

TradeEdge is a trading affiliate website. Visitors can compare prop firms and brokers, read reviews, learn trading with free guides and use free calculators. Prop firms, brokers, education articles, newsletter sign-ups and contact messages are stored in MySQL.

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
DB_NAME=tradeedge
```

3. Start the dev server:

```bash
npm run dev
```

Open http://localhost:3000.

The app creates the tables and loads starter data the first time it connects. If the database is not set, the site still opens with built-in starter data, but forms return an error. Check `GET /api/health/` to see the database status.

## Pages

- `/` homepage
- `/prop-firms/`, `/prop-firms/[slug]/` prop firms list and reviews
- `/compare-prop-firms/` compare up to three prop firms
- `/brokers/`, `/broker-review/[slug]/` broker list and reviews
- `/compare-brokers/` compare up to three brokers
- `/education/`, `/education/[slug]/` trading education hub and guides
- `/tools/` all tools
- `/prop-firm-calculator/`, `/position-size-calculator/` calculators
- `/fx-fee-calculator/`, `/brokerage-fee-calculator/` fee calculators
- `/find-my-match/` quiz that matches visitors to prop firms or brokers
- `/scam-broker-shield/` checks a firm against our reviewed list
- `/search/` search prop firms, brokers and guides
- `/about-us/`, `/faqs/`, `/contact-us/`
- `/affiliate-disclosure/`, `/privacy-policy/`, `/terms-and-conditions/`

Old BrokR URLs (`/best-brokers-one`, `/best-brokers-two`, `/blog`, `/find-my-broker`, `/asset-compass`, `/my-first-stock-trade`, `/sign-in`, `/sign-up`) redirect to the new pages. See `next.config.mjs`.

## Affiliate links

Every prop firm and broker has an `affiliate_url` column in MySQL. The buttons "Get Funded" and "Visit Broker" use this link with `rel="sponsored nofollow"` and open in a new tab. To add your own tracking links, update the value in phpMyAdmin:

```sql
UPDATE prop_firms SET affiliate_url = 'https://your-tracking-link' WHERE slug = 'ftmo';
UPDATE brokers SET affiliate_url = 'https://your-tracking-link' WHERE slug = 'oanda';
```

The starter data uses the official company websites. Replace them with your affiliate links before you send traffic.

## Content in MySQL

- `prop_firms` — prop firm name, funding, profit split, fees, rules, links
- `brokers` — broker name, market, fees, protection, links
- `education_articles` — guides with category, level, content
- `newsletter_subscribers`, `contact_messages` — form data

On an existing BrokR database, the app adds the new columns and tables and loads the new starter data on the first request. No manual SQL is needed. `database/schema.sql` has the full schema if you prefer to import it by hand.

## Images

`public/images` holds local placeholder images. Replace a file with the same name to change it. `npm run prebuild` (runs before `npm run build`) creates any missing placeholder file.

## Deploy to Hostinger

See [DEPLOY.md](DEPLOY.md).
