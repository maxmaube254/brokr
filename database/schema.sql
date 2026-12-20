-- TradeEdge database schema for MySQL 8 / MariaDB 10.4+
-- Import this file in Hostinger phpMyAdmin if you want to create the tables by hand.
-- The app also creates these tables and adds the starter data on the first request.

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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS contact_messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  email VARCHAR(255) NOT NULL,
  subject VARCHAR(255) NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
