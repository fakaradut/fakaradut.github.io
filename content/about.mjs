// About and editorial policy: /about/, in English only. Who makes the apps and guides, which sources the health
// guides follow, how they are kept current and how to report a mistake (Google's "who, how, why" for health pages).
// build.mjs calls writeAbout(), which writes the page and returns its sitemap entry. Same look as the press kit.
import fs from 'node:fs';
import path from 'node:path';

import { CSS, MARK_SVG } from './fluffytail.mjs';

const SITE = 'https://moonarcworks.com';
const MAIL = 'support@moonarcworks.com';
const URL = '/about/';
const TITLE = 'About Moon Arc Works and how we write our guides';
const DESC = 'Who makes AirAgain, Petiverse and Fluffytail, which sources our health guides follow, how we keep them current and how to report a mistake.';

const SOURCES = [
  ['Quitting smoking and vaping (AirAgain)', [
    ['World Health Organization (WHO)', 'https://www.who.int/news-room/questions-and-answers/item/tobacco-health-benefits-of-smoking-cessation'],
    ['Smokefree.gov (U.S. National Cancer Institute)', 'https://smokefree.gov/'],
  ]],
  ['Pet health, first aid and poisons (Petiverse)', [
    ['World Small Animal Veterinary Association (WSAVA) vaccination guidelines', 'https://wsava.org/'],
    ['ASPCA Animal Poison Control', 'https://www.aspca.org/pet-care/aspca-poison-control'],
    ['Pet Poison Helpline', 'https://www.petpoisonhelpline.com/'],
    ['MSD Veterinary Manual', 'https://www.msdvetmanual.com/'],
    ['RSPCA', 'https://www.rspca.org.uk/'],
  ]],
];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function body() {
  const sources = SOURCES.map(([topic, list]) => `<h3>${esc(topic)}</h3>
<ul>${list.map(([name, href]) => `<li><a href="${href}" rel="noopener">${esc(name)}</a></li>`).join('')}</ul>`).join('\n');
  return `<p class="kicker">About</p>
<h1>About Moon Arc Works <span class="serif">and how we write our guides</span></h1>
<p class="lead">Moon Arc Works is a small independent studio in Türkiye. We make AirAgain, a quit smoking and vaping companion; Petiverse, a pet health record with a vet finder and a lost-pet kit; and Fluffytail, a 3D adventure game for children aged 6 to 8.</p>
<div class="doc text">
<h2>What our apps do</h2>
<p>Our apps need no account, and what you enter stays on your phone unless you choose to share it, back it up or send a question to Petiverse's assistant. AirAgain and Petiverse help you keep track and find information; they do not diagnose, prescribe or replace a doctor or a vet.</p>
<h2>How we write the health guides</h2>
<p>The studio writes the guides on our sites: quitting smoking and vaping, pet first aid, vaccine schedules and foods and plants that are dangerous for pets. Each guide follows public guidance from the health and veterinary organisations below, and lists the pages it is based on at the bottom.</p>
<p>We keep to what these sources say. Where they disagree or are unsure, we say so instead of picking a side, and we point to a doctor, a vet or a poison helpline whenever someone may be in danger.</p>
${sources}
<h2>How we keep them current</h2>
<p>Every guide shows the date it was last updated. When we update a guide, we check its facts against the sources again and make sure every source link still works. Translations follow the same text as the original page.</p>
<h2>Not medical or veterinary advice</h2>
<p>Our guides are general information. If you or your pet may be ill, hurt or poisoned, call a doctor, a vet or an emergency service straight away.</p>
<h2>Found a mistake?</h2>
<p>Write to <a href="mailto:${MAIL}">${MAIL}</a>. We correct errors and update the date on the page.</p>
</div>
<div class="box">
<h2>Contact</h2>
<p>Moon Arc Works · <a href="mailto:${MAIL}">${MAIL}</a> · <a href="/press/">Press kit</a></p>
</div>`;
}

function page() {
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: TITLE,
    url: SITE + URL,
    inLanguage: 'en',
    about: { '@id': SITE + '/#org' },
    publisher: { '@id': SITE + '/#org' },
  };
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(TITLE)} | Moon Arc Works</title>
<meta name="description" content="${esc(DESC)}">
<meta name="theme-color" content="#070B1C">
<meta name="color-scheme" content="dark">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="canonical" href="${SITE}${URL}">
<meta property="og:type" content="website">
<meta property="og:url" content="${SITE}${URL}">
<meta property="og:title" content="${esc(TITLE)}">
<meta property="og:description" content="${esc(DESC)}">
<meta property="og:locale" content="en_US">
<meta property="og:site_name" content="Moon Arc Works">
<meta property="og:image" content="${SITE}/assets/og.png">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>${CSS}</style>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header>
  <div class="wrap">
    <a class="brand" href="/" aria-label="Moon Arc Works home">${MARK_SVG}Moon Arc Works</a>
  </div>
</header>
<main id="main" class="wrap">
${body()}
</main>
<footer>
  <div class="wrap">
    <span>© 2026 Moon Arc Works</span>
    <nav aria-label="Footer"><a href="/">Moon Arc Works</a><a href="/press/">Press kit</a><a href="/about/" aria-current="page">About</a><a href="mailto:${MAIL}">Contact</a></nav>
  </div>
</footer>
</body>
</html>
`;
}

// Writes /about/ and returns its sitemap entry as an [url, {en}] pair.
export function writeAbout() {
  const html = page();
  const file = path.join('.', URL, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== html) fs.writeFileSync(file, html);
  return [[SITE + URL, { en: SITE + URL }]];
}
