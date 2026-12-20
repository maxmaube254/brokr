# Deploy BrokR to Hostinger with MySQL

This site needs Node.js and a MySQL database. It does not use static export.

## 1. Make the database in Hostinger

1. Log in to hPanel and open **Databases -> MySQL Databases**.
2. Create a database and a user. Give the user full access to that database.
3. Write down four values: database name, user name, password, and host. Hostinger usually shows host as `localhost` or `srvXXXX.hstgr.io`. Use the value that hPanel shows.
4. (Optional) Open phpMyAdmin for the database and import `database/schema.sql`. If you skip this step, the app makes the tables and loads starter data on the first page request.

## 2. Put the code on GitHub

The code is in the `brokr` repository: https://github.com/maxmaube254/brokr

## 3. Set up the Node.js app in Hostinger

Shared Hostinger plans: open **hPanel -> Advanced -> Node.js** (or **Website -> Node.js**).

1. Create a new Node.js application.
2. Set the application root to the folder that holds `package.json`.
3. Set the startup command to `npm start`.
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

6. Install packages: press **Run NPM Install**, or run `npm install --legacy-peer-deps` in the terminal.
7. Run `npm run build`.
8. Start or restart the application.

For VPS or Cloud plans you can do the same steps in SSH, then keep the app alive with PM2:

```bash
npm install --legacy-peer-deps
npm run build
pm2 start npm --name brokr -- start
```

## 4. Check that it works

- Open your domain. You should see the homepage.
- Open `https://yourdomain.com/api/health/`. It must show `{"ok":true,"database":"connected"}`.
- Send a test message from the Contact page and check the `contact_messages` table in phpMyAdmin.
- Subscribe with an email in the footer and check the `newsletter_subscribers` table.

## Notes

- Hostinger shared hosting must run the app as a Node.js app. A plain `public_html` upload will not work, because pages read MySQL on each request.
- Replace the images in `public/images` to use real logos and artwork. Missing placeholders are recreated by `npm run build`.
- Never commit `.env` or the database password to GitHub. Set the values only in Hostinger.
