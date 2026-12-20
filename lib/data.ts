import type { RowDataPacket } from "mysql2";
import type { Broker, EducationArticle, PropFirm } from "./types";
import { dbConfigured, ensureSchema, getPool } from "./db";
import { seedBrokers } from "./seed-brokers";
import { seedPropFirms } from "./seed-prop-firms";
import { seedArticles } from "./seed-articles";

type BrokerRow = RowDataPacket & {
  slug: string;
  title: string;
  image: string;
  category: string | null;
  rating: string;
  users: string;
  fee_level: string;
  inactivity_fee: string;
  investor_protection: string;
  mobile_platform: string;
  summary: string | null;
  affiliate_url: string | null;
};

type PropFirmRow = RowDataPacket & {
  slug: string;
  name: string;
  image: string;
  rating: string;
  users: string;
  max_funding: string;
  profit_split: string;
  challenge_fee: string;
  profit_target: string;
  daily_loss: string;
  max_loss: string;
  payout: string;
  platform: string;
  markets: string;
  summary: string | null;
  affiliate_url: string | null;
};

type ArticleRow = RowDataPacket & {
  slug: string;
  title: string;
  category: string;
  level: string;
  excerpt: string | null;
  content: string | null;
  image: string;
  author: string;
  read_time: string;
  published_at: Date | string;
};

function mapBroker(row: BrokerRow): Broker {
  return {
    slug: row.slug,
    title: row.title,
    image: row.image,
    category: row.category || "Forex",
    rating: row.rating,
    users: row.users,
    feeLevel: row.fee_level,
    inactivityFee: row.inactivity_fee,
    investorProtection: row.investor_protection,
    mobilePlatform: row.mobile_platform,
    summary: row.summary ?? "",
    affiliateUrl: row.affiliate_url ?? "",
  };
}

function mapPropFirm(row: PropFirmRow): PropFirm {
  return {
    slug: row.slug,
    name: row.name,
    image: row.image,
    rating: row.rating,
    users: row.users,
    maxFunding: row.max_funding,
    profitSplit: row.profit_split,
    challengeFee: row.challenge_fee,
    profitTarget: row.profit_target,
    dailyLoss: row.daily_loss,
    maxLoss: row.max_loss,
    payout: row.payout,
    platform: row.platform,
    markets: row.markets,
    summary: row.summary ?? "",
    affiliateUrl: row.affiliate_url ?? "",
  };
}

function mapArticle(row: ArticleRow): EducationArticle {
  const date = row.published_at instanceof Date ? row.published_at.toISOString().slice(0, 10) : String(row.published_at);
  return {
    slug: row.slug,
    title: row.title,
    category: row.category,
    level: row.level,
    excerpt: row.excerpt ?? "",
    content: row.content ?? "",
    image: row.image,
    author: row.author,
    publishedAt: date,
    readTime: row.read_time || "5 min read",
  };
}

export async function getBrokers(): Promise<Broker[]> {
  if (!dbConfigured()) return seedBrokers;
  try {
    await ensureSchema();
    const [rows] = await getPool().query<BrokerRow[]>(
      "SELECT slug, title, image, category, rating, users, fee_level, inactivity_fee, investor_protection, mobile_platform, summary, affiliate_url FROM brokers ORDER BY sort_order ASC, id ASC"
    );
    return rows.length ? rows.map(mapBroker) : seedBrokers;
  } catch (error) {
    console.error("MySQL read failed (brokers). Using built-in data.", error);
    return seedBrokers;
  }
}

export async function getBroker(slug: string): Promise<Broker | undefined> {
  const brokers = await getBrokers();
  const key = decodeURIComponent(slug).toLowerCase();
  return brokers.find((b) => b.slug === key);
}

export async function getPropFirms(): Promise<PropFirm[]> {
  if (!dbConfigured()) return seedPropFirms;
  try {
    await ensureSchema();
    const [rows] = await getPool().query<PropFirmRow[]>(
      "SELECT slug, name, image, rating, users, max_funding, profit_split, challenge_fee, profit_target, daily_loss, max_loss, payout, platform, markets, summary, affiliate_url FROM prop_firms ORDER BY sort_order ASC, id ASC"
    );
    return rows.length ? rows.map(mapPropFirm) : seedPropFirms;
  } catch (error) {
    console.error("MySQL read failed (prop_firms). Using built-in data.", error);
    return seedPropFirms;
  }
}

export async function getPropFirm(slug: string): Promise<PropFirm | undefined> {
  const firms = await getPropFirms();
  const key = decodeURIComponent(slug).toLowerCase();
  return firms.find((f) => f.slug === key);
}

export async function getArticles(): Promise<EducationArticle[]> {
  if (!dbConfigured()) return seedArticles;
  try {
    await ensureSchema();
    const [rows] = await getPool().query<ArticleRow[]>(
      "SELECT slug, title, category, level, excerpt, content, image, author, read_time, published_at FROM education_articles ORDER BY published_at DESC, id DESC"
    );
    return rows.length ? rows.map(mapArticle) : seedArticles;
  } catch (error) {
    console.error("MySQL read failed (education_articles). Using built-in data.", error);
    return seedArticles;
  }
}

export async function getArticle(slug: string): Promise<EducationArticle | undefined> {
  const articles = await getArticles();
  const key = decodeURIComponent(slug).toLowerCase();
  return articles.find((a) => a.slug === key);
}
