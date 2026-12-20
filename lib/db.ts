import mysql from "mysql2/promise";
import { seedBrokers } from "./seed-brokers";
import { seedPosts } from "./seed-posts";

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

async function createSchema() {
  const db = getPool();

  await db.execute(`
    CREATE TABLE IF NOT EXISTS brokers (
      id INT AUTO_INCREMENT PRIMARY KEY,
      slug VARCHAR(160) NOT NULL UNIQUE,
      title VARCHAR(160) NOT NULL,
      image VARCHAR(255) NOT NULL,
      rating VARCHAR(10) NOT NULL DEFAULT '4.5',
      users VARCHAR(40) NOT NULL DEFAULT '0',
      fee_level VARCHAR(60) NOT NULL DEFAULT 'Low',
      inactivity_fee VARCHAR(60) NOT NULL DEFAULT 'No',
      investor_protection VARCHAR(60) NOT NULL DEFAULT 'Yes',
      mobile_platform VARCHAR(60) NOT NULL DEFAULT 'Yes',
      summary TEXT NULL,
      sort_order INT NOT NULL DEFAULT 0,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS blog_posts (
      id INT AUTO_INCREMENT PRIMARY KEY,
      slug VARCHAR(200) NOT NULL UNIQUE,
      title VARCHAR(255) NOT NULL,
      category VARCHAR(100) NOT NULL DEFAULT 'Guides',
      excerpt TEXT NULL,
      content MEDIUMTEXT NULL,
      image VARCHAR(255) NOT NULL DEFAULT '/images/blog-1.png',
      author VARCHAR(120) NOT NULL DEFAULT 'BrokR Team',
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

  const [brokerRows] = await db.query<mysql.RowDataPacket[]>("SELECT COUNT(*) AS total FROM brokers");
  if (Number(brokerRows[0]?.total ?? 0) === 0) {
    const values = seedBrokers.map((b, i) => [b.slug, b.title, b.image, b.rating, b.users, b.feeLevel, b.inactivityFee, b.investorProtection, b.mobilePlatform, b.summary, i]);
    await db.query("INSERT INTO brokers (slug, title, image, rating, users, fee_level, inactivity_fee, investor_protection, mobile_platform, summary, sort_order) VALUES ?", [values]);
  }

  const [postRows] = await db.query<mysql.RowDataPacket[]>("SELECT COUNT(*) AS total FROM blog_posts");
  if (Number(postRows[0]?.total ?? 0) === 0) {
    const values = seedPosts.map((p) => [p.slug, p.title, p.category, p.excerpt, p.content, p.image, p.author, p.publishedAt]);
    await db.query("INSERT INTO blog_posts (slug, title, category, excerpt, content, image, author, published_at) VALUES ?", [values]);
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
