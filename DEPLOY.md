# Deploy TradeEdge to Hostinger with MySQL

This site needs Node.js and a MySQL database. It does not use static export.

## 1. Make the database in Hostinger

1. Log in to hPanel and open **Databases → MySQL Databases**.
2. Create a database and a user. Give the user full access to that database.
3. Write down four values: database name, user name, password, and host. Hostinger usually shows host as `localhost` or `srvXXXX.hstgr.io`. Use the value that hPanel shows.
4. (Optional) Open **phpMyAdmin** for the database and import `database/schema.sql`. This makes the tables. If you skip this step, the app makes the tables and loads starter data on the first page request.

If you already have the old BrokR database: keep it. The app adds the new `prop_firms` and `education_articles` tables, adds the new `brokers` columns and loads the new starter data on the first request.

## 2. Put the code on GitHub

The code is in the `brokr` repository. You can also download the ZIP from GitHub and upload the files to Hostinger.

## 3. Set up the Node.js app in Hostinger

Shared Hostinger plans: open **hPanel → Advanced → Node.js** (or **Website → Node.js**).

1. Create a new Node.js application.
2. Set the application root to the folder that holds `package.json` (for example `domains/yourdomain.com/tradeedge`).
3. Set the startup file to `node_modules/next/dist/bin/next` with the argument `start`, or use the start command `npm start`. If the panel only accepts one startup file, use `npm start` in the run command field.
4. Set the Node.js version to **20** (18 or newer also works).
5. Add these environment variables in the Node.js panel:

```
DB_HOST=localhost
DB_PORT=3306
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_NAME=your_database_name
NODE_ENV=production
```

6. Install packages. In the Node.js panel press **Run NPM Install**, or run `npm install --legacy-peer-deps` in the terminal.
7. Run `npm run build`.
8. Start or restart the application.

For VPS or Cloud plans you can do the same steps in SSH, then keep the app alive with PM2:

```bash
npm install --legacy-peer-deps
npm run build
pm2 start npm --name tradeedge -- start
```

## 4. Add your affiliate links

The "Get Funded" and "Visit Broker" buttons read the `affiliate_url` column in MySQL. The starter data uses the official company websites. To use your own tracking links, open phpMyAdmin and run:

```sql
UPDATE prop_firms SET affiliate_url = 'https://your-tracking-link' WHERE slug = 'ftmo';
UPDATE brokers SET affiliate_url = 'https://your-tracking-link' WHERE slug = 'oanda';
```

## 5. Check that it works

- Open your domain. You should see the homepage.
- Open `https://yourdomain.com/api/health/`. It must show `{"ok":true,"database":"connected"}`.
- Open `/prop-firms/`, `/brokers/`, `/education/` and `/tools/`. Each page must load.
- Send a test message from the Contact page and check the `contact_messages` table in phpMyAdmin.
- Subscribe with an email in the footer and check the `newsletter_subscribers` table.

## Notes

- Hostinger shared hosting must run the app as a Node.js app. A plain `public_html` upload of the built files will not work, because the pages read MySQL on each request.
- Replace the images in `public/images` to use real logos and artwork.
- Update the contact email and phone number in the footer and contact page before you go live.
- Never commit `.env` or the database password to GitHub. Set the values only in Hostinger.
