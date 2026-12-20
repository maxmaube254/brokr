import mysql from "mysql2/promise";
import { seedBrokers } from "./seed-brokers";
import { seedPropFirms } from "./seed-prop-firms";
import { seedArticles } from "./seed-articles";

let pool: mysql.Pool | null = null;
let schemaReady: Promise<void> | null = null;

export function dbConfigured() {
  return Boolean(process.env.DB_HOST && process.env.DB_USER && process.env.DB_NAME);
}

export function getPool() {
  if (!pool) {
    pool = mysql.createPool({
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT ?? 3306),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      waitForConnections: true,
      connectionLimit: 5,
      charset: "utf8mb4",
    });
  }
  return pool;
}

// Slugs that came with the old "BrokR" starter data. They are removed on upgrade.
const retiredBrokerSlugs = ["fidelity-investments", "ninjatrader-brokerage", "adm-investor-services", "robinhood", "ally-invest"];

async function columnExists(table: string, column: string) {
  const [rows] = await getPool().query<mysql.RowDataPacket[]>(
    "SELECT COUNT(*) AS total FROM information_schema.columns WHERE table_schema = DATABASE() AND table_name = ? AND column_name = ?",
    [table, column]
  );
  return Number(rows[0]?.total ?? 0) > 0;
}

async function ensureColumn(table: string, column: string, definition: string) {
  if (await columnExists(table, column)) return;
  await getPool().query(`ALTER TABLE \`${table}\` ADD COLUMN \`${column}\` ${definition}`);
}

async function createSchema() {
  const db = getPool();

  await db.execute(`
    CREATE TABLE IF NOT EXISTS brokers (
      id INT AUTO_INCREMENT PRIMARY KEY,
      slug VARCHAR(160) NOT NULL UNIQUE,
      title VARCHAR(160) NOT NULL,
      image VARCHAR(255) NOT NULL,
      category VARCHAR(60) NOT NULL DEFAULT 'Forex',
      rating VARCHAR(10) NOT NULL DEFAULT '4.5',
      users VARCHAR(40) NOT NULL DEFAULT '0',
      fee_level VARCHAR(60) NOT NULL DEFAULT 'Low',
      inactivity_fee VARCHAR(60) NOT NULL DEFAULT 'No',
      investor_protection VARCHAR(60) NOT NULL DEFAULT 'Yes',
      mobile_platform VARCHAR(60) NOT NULL DEFAULT 'Yes',
      summary TEXT NULL,
      affiliate_url VARCHAR(500) NOT NULL DEFAULT '',
      sort_order INT NOT NULL DEFAULT 0,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  // Upgrade tables that were made by the old BrokR version.
  await ensureColumn("brokers", "category", "VARCHAR(60) NOT NULL DEFAULT ''");
  await ensureColumn("brokers", "affiliate_url", "VARCHAR(500) NOT NULL DEFAULT ''");

  await db.execute(`
    CREATE TABLE IF NOT EXISTS prop_firms (
      id INT AUTO_INCREMENT PRIMARY KEY,
      slug VARCHAR(160) NOT NULL UNIQUE,
      name VARCHAR(160) NOT NULL,
      image VARCHAR(255) NOT NULL,
      rating VARCHAR(10) NOT NULL DEFAULT '4.5',
      users VARCHAR(40) NOT NULL DEFAULT '0',
      max_funding VARCHAR(60) NOT NULL DEFAULT '',
      profit_split VARCHAR(60) NOT NULL DEFAULT '',
      challenge_fee VARCHAR(60) NOT NULL DEFAULT '',
      profit_target VARCHAR(60) NOT NULL DEFAULT '',
      daily_loss VARCHAR(60) NOT NULL DEFAULT '',
      max_loss VARCHAR(60) NOT NULL DEFAULT '',
      payout VARCHAR(60) NOT NULL DEFAULT '',
      platform VARCHAR(160) NOT NULL DEFAULT '',
      markets VARCHAR(160) NOT NULL DEFAULT '',
      summary TEXT NULL,
      affiliate_url VARCHAR(500) NOT NULL DEFAULT '',
      sort_order INT NOT NULL DEFAULT 0,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS education_articles (
      id INT AUTO_INCREMENT PRIMARY KEY,
      slug VARCHAR(200) NOT NULL UNIQUE,
      title VARCHAR(255) NOT NULL,
      category VARCHAR(100) NOT NULL DEFAULT 'Getting Started',
      level VARCHAR(40) NOT NULL DEFAULT 'Beginner',
      excerpt TEXT NULL,
      content MEDIUMTEXT NULL,
      image VARCHAR(255) NOT NULL DEFAULT '/images/education/education-1.png',
      author VARCHAR(120) NOT NULL DEFAULT 'TradeEdge Team',
      read_time VARCHAR(30) NOT NULL DEFAULT '5 min read',
      published_at DATE NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS newsletter_subscribers (
      id INT AUTO_INCREMENT PRIMARY KEY,
      email VARCHAR(255) NOT NULL UNIQUE,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS contact_messages (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(160) NOT NULL,
      email VARCHAR(255) NOT NULL,
      subject VARCHAR(255) NULL,
      message TEXT NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  // Brokers: remove old starter rows, add missing seed rows and fill new columns on old rows.
  if (retiredBrokerSlugs.length) {
    await db.query("DELETE FROM brokers WHERE slug IN (?)", [retiredBrokerSlugs]);
  }
  const [brokerRows] = await db.query<mysql.RowDataPacket[]>("SELECT slug FROM brokers");
  const existingBrokerSlugs = new Set(brokerRows.map((r) => String(r.slug)));
  const missingBrokers = seedBrokers.filter((b) => !existingBrokerSlugs.has(b.slug));
  if (missingBrokers.length) {
    const values = missingBrokers.map((b, i) => [b.slug, b.title, b.image, b.category, b.rating, b.users, b.feeLevel, b.inactivityFee, b.investorProtection, b.mobilePlatform, b.summary, b.affiliateUrl, i]);
    await db.query(
      "INSERT IGNORE INTO brokers (slug, title, image, category, rating, users, fee_level, inactivity_fee, investor_protection, mobile_platform, summary, affiliate_url, sort_order) VALUES ?",
      [values]
    );
  }
  for (const b of seedBrokers) {
    if (!existingBrokerSlugs.has(b.slug)) continue;
    await db.execute("UPDATE brokers SET category = IF(category = '', ?, category), affiliate_url = IF(affiliate_url = '', ?, affiliate_url) WHERE slug = ?", [b.category, b.affiliateUrl, b.slug]);
  }

  // Prop firms: seed when the table is empty.
  const [firmRows] = await db.query<mysql.RowDataPacket[]>("SELECT COUNT(*) AS total FROM prop_firms");
  if (Number(firmRows[0]?.total ?? 0) === 0) {
    const values = seedPropFirms.map((f, i) => [f.slug, f.name, f.image, f.rating, f.users, f.maxFunding, f.profitSplit, f.challengeFee, f.profitTarget, f.dailyLoss, f.maxLoss, f.payout, f.platform, f.markets, f.summary, f.affiliateUrl, i]);
    await db.query(
      "INSERT INTO prop_firms (slug, name, image, rating, users, max_funding, profit_split, challenge_fee, profit_target, daily_loss, max_loss, payout, platform, markets, summary, affiliate_url, sort_order) VALUES ?",
      [values]
    );
  }

  // Education articles: seed when the table is empty.
  const [articleRows] = await db.query<mysql.RowDataPacket[]>("SELECT COUNT(*) AS total FROM education_articles");
  if (Number(articleRows[0]?.total ?? 0) === 0) {
    const values = seedArticles.map((a) => [a.slug, a.title, a.category, a.level, a.excerpt, a.content, a.image, a.author, a.readTime, a.publishedAt]);
    await db.query(
      "INSERT INTO education_articles (slug, title, category, level, excerpt, content, image, author, read_time, published_at) VALUES ?",
      [values]
    );
  }
}

export async function ensureSchema() {
  if (!schemaReady) {
    schemaReady = createSchema().catch((error) => {
      schemaReady = null;
      throw error;
    });
  }
  return schemaReady;
}
