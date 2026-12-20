// Creates local placeholder images so the template can build without the original artwork.
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const root = path.join(__dirname, "..", "public", "images");

const sizes = (w, h) => [w, h];
const WIDE = sizes(1200, 700);
const CARD = sizes(600, 400);
const ICON = sizes(96, 96);
const LOGO = sizes(240, 64);

const images = {
  "logo.png": LOGO,
  "404.png": sizes(600, 360),
  "footer-bg.png": WIDE,
  "footer-three-bg.png": WIDE,
  "hero-three-bg.png": WIDE,
  "breadcrumb-bg.png": sizes(1600, 500),
  "discussion-bg.png": sizes(1600, 600),
  "breadcrumb-img.png": CARD,
  "hero-el.png": sizes(120, 120),
  "check.png": sizes(24, 24),
  "check-yellow.png": sizes(24, 24),
  "minus.png": sizes(48, 48),
  "plus.png": sizes(48, 48),
  "minus-secondary.png": sizes(48, 48),
  "plus-primary.png": sizes(48, 48),
  "googleplay.png": sizes(160, 52),
  "appstore.png": sizes(160, 52),
  "googleplay-white.png": sizes(160, 52),
  "appstore-white.png": sizes(160, 52),
  "home-one-apps.png": CARD,
  "home-one-expertise.png": CARD,
  "home-one-faq.png": CARD,
  "home-one-filter.png": CARD,
  "home-one-hero.png": WIDE,
  "home-one-alert.png": CARD,
  "home-one-match.png": CARD,
  "home-one-join-discussion.png": CARD,
  "home-two-app.png": CARD,
  "home-two-feedback.png": CARD,
  "home-two-success-1.png": CARD,
  "home-two-success-2.png": CARD,
  "home-two-success-3.png": CARD,
  "home-two-hero-1.png": sizes(1600, 900),
  "home-two-hero-2.png": sizes(1600, 900),
  "home-two-hero-3.png": sizes(1600, 900),
  "home-two-hero-4.png": sizes(1600, 900),
  "empower-one.png": CARD,
  "empower-two.png": CARD,
  "home-three-hero-1.png": CARD,
  "home-three-hero-2.png": CARD,
  "home-three-hero-3.png": CARD,
  "home-three-hero-play-btn.png": sizes(120, 120),
  "home-three-commitment-1.png": CARD,
  "home-three-commitment-2.png": CARD,
  "home-three-customer.png": CARD,
  "top-reason-1.png": CARD,
  "top-reason-2.png": CARD,
  "compare-1.png": CARD,
  "compare-2.png": CARD,
  "client-1.png": CARD,
  "client-2.png": CARD,
  "client-3.png": CARD,
  "blog-1.png": sizes(800, 480),
  "blog-details-video.png": sizes(1000, 560),
};

for (let i = 1; i <= 10; i++) images[`broker-category/broker-category-${i}.png`] = sizes(96, 96);
for (let i = 1; i <= 8; i++) images[`tools/tool-${i}.png`] = sizes(96, 96);
for (let i = 1; i <= 8; i++) images[`investment/investment-${i}.png`] = sizes(120, 120);
for (const slug of ["oanda", "interactive-brokers", "pepperstone", "ic-markets", "xm", "etoro", "plus500", "schwab", "kraken", "coinbase", "ninjatrader", "admirals"]) images[`brokers/${slug}.png`] = sizes(120, 120);
for (const slug of ["ftmo", "fundednext", "the5ers", "e8-markets", "topstep", "apex-trader-funding", "funded-trading-plus", "goat-funded-trader"]) images[`prop-firms/${slug}.png`] = sizes(120, 120);
for (let i = 1; i <= 9; i++) images[`education/education-${i}.png`] = sizes(800, 480);
for (let i = 1; i <= 5; i++) images[`user/user-${i}.png`] = sizes(160, 160);
for (const c of ["usa", "uk", "australia", "germany", "uae"]) images[`country/${c}.png`] = sizes(96, 64);
for (const c of ["google", "discord", "dropbox", "feedly", "loom", "shopify", "lattice", "airtable", "jotform"]) images[`clients/${c}.png`] = sizes(160, 60);
for (const c of ["discord", "dropbox", "feedly", "loom", "shopify"]) images[`clients/${c}-black.png`] = sizes(160, 60);

const palette = [
  ["#0050db", "#0a2a6b"],
  ["#fdad00", "#8a5c00"],
  ["#2fa75f", "#0b4a2c"],
  ["#0b3b34", "#002922"],
  ["#434956", "#171f2e"],
];

const label = (file) => path.basename(file).replace(/\.png$/, "").replace(/[-_]/g, " ");

(async () => {
  let count = 0;
  const entries = Object.entries(images);
  for (let idx = 0; idx < entries.length; idx++) {
    const [rel, [w, h]] = entries[idx];
    const out = path.join(root, rel);
    if (fs.existsSync(out)) continue; // keep real images that were uploaded
    fs.mkdirSync(path.dirname(out), { recursive: true });
    const [a, b] = palette[idx % palette.length];
    const small = Math.min(w, h) <= 160;
    const fontSize = small ? Math.max(10, Math.min(w, h) / 5) : Math.max(18, Math.min(w, h) / 14);
    const text = small ? "" : label(rel);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
      <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>
      <rect width="${w}" height="${h}" fill="url(#g)"/>
      <circle cx="${w * 0.82}" cy="${h * 0.2}" r="${Math.min(w, h) * 0.22}" fill="#ffffff" fill-opacity="0.08"/>
      <circle cx="${w * 0.15}" cy="${h * 0.85}" r="${Math.min(w, h) * 0.3}" fill="#ffffff" fill-opacity="0.06"/>
      ${text ? `<text x="50%" y="50%" text-anchor="middle" dominant-baseline="middle" font-family="Arial, sans-serif" font-size="${fontSize}" font-weight="600" fill="#ffffff" fill-opacity="0.9">${text}</text>` : ""}
    </svg>`;
    await sharp(Buffer.from(svg)).png().toFile(out);
    count++;
  }
  console.log(`Generated ${count} placeholder images in ${root}`);
})();
