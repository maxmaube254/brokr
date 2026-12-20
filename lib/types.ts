export type Broker = {
  slug: string;
  title: string;
  image: string;
  category: string;
  rating: string;
  users: string;
  feeLevel: string;
  inactivityFee: string;
  investorProtection: string;
  mobilePlatform: string;
  summary: string;
  affiliateUrl: string;
};

export type PropFirm = {
  slug: string;
  name: string;
  image: string;
  rating: string;
  users: string;
  maxFunding: string;
  profitSplit: string;
  challengeFee: string;
  profitTarget: string;
  dailyLoss: string;
  maxLoss: string;
  payout: string;
  platform: string;
  markets: string;
  summary: string;
  affiliateUrl: string;
};

export type EducationArticle = {
  slug: string;
  title: string;
  category: string;
  level: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  publishedAt: string;
  readTime: string;
};
