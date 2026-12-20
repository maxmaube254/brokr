import type { RowDataPacket } from "mysql2";
import type { BlogPost, Broker } from "./types";
import { dbConfigured, ensureSchema, getPool } from "./db";
import { seedBrokers } from "./seed-brokers";
import { seedPosts } from "./seed-posts";

type BrokerRow = RowDataPacket & {
  slug: string;
  title: string;
  image: string;
  rating: string;
  users: string;
  fee_level: string;
  inactivity_fee: string;
  investor_protection: string;
  mobile_platform: string;
  summary: string | null;
};

type PostRow = RowDataPacket & {
  slug: string;
  title: string;
  category: string;
  excerpt: string | null;
  content: string | null;
  image: string;
  author: string;
  published_at: Date | string;
};

function mapBroker(row: BrokerRow): Broker {
  return {
    slug: row.slug,
    title: row.title,
    image: row.image,
    rating: row.rating,
    users: row.users,
    feeLevel: row.fee_level,
    inactivityFee: row.inactivity_fee,
    investorProtection: row.investor_protection,
    mobilePlatform: row.mobile_platform,
    summary: row.summary ?? "",
  };
}

function mapPost(row: PostRow): BlogPost {
  const date = row.published_at instanceof Date ? row.published_at.toISOString().slice(0, 10) : String(row.published_at);
  return {
    slug: row.slug,
    title: row.title,
    category: row.category,
    excerpt: row.excerpt ?? "",
    content: row.content ?? "",
    image: row.image,
    author: row.author,
    publishedAt: date,
  };
}

export async function getBrokers(): Promise<Broker[]> {
  if (!dbConfigured()) return seedBrokers;
  try {
    await ensureSchema();
    const [rows] = await getPool().query<BrokerRow[]>("SELECT slug, title, image, rating, users, fee_level, inactivity_fee, investor_protection, mobile_platform, summary FROM brokers ORDER BY sort_order ASC, id ASC");
    return rows.length ? rows.map(mapBroker) : seedBrokers;
  } catch (error) {
    console.error("MySQL read failed (brokers). Using built-in data.", error);
    return seedBrokers;
  }
}

export async function getBroker(slug: string): Promise<Broker | undefined> {
  const brokers = await getBrokers();
  return brokers.find((b) => b.slug === slug) ?? brokers.find((b) => b.slug === "oanda") ?? brokers[0];
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  if (!dbConfigured()) return seedPosts;
  try {
    await ensureSchema();
    const [rows] = await getPool().query<PostRow[]>("SELECT slug, title, category, excerpt, content, image, author, published_at FROM blog_posts ORDER BY published_at DESC, id DESC");
    return rows.length ? rows.map(mapPost) : seedPosts;
  } catch (error) {
    console.error("MySQL read failed (blog_posts). Using built-in data.", error);
    return seedPosts;
  }
}

export async function getBlogPost(slug: string): Promise<BlogPost | undefined> {
  const posts = await getBlogPosts();
  return posts.find((p) => p.slug === slug);
}
