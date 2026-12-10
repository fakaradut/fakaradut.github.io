// Press kit: /press/ (an index) and /press/<app>/ for AirAgain, Petiverse and Fluffytail, in English only.
// build.mjs calls writePress(), which writes the four pages and returns their sitemap entries.
// Each app page: icon, short and long description (100 and 300 words, facts from the app's store texts), five
// screenshots, store links, a video if one exists, key facts and the contact address. Edit the words here, then run
// `node build.mjs`. Same look as the Fluffytail legal pages (content/fluffytail.mjs): plain HTML and CSS, no scripts.
import fs from 'node:fs';
import path from 'node:path';

import { CSS, MARK_SVG } from './fluffytail.mjs';

const SITE = 'https://moonarcworks.com';
const MAIL = 'support@moonarcworks.com';
const STUDIO = 'Made by Moon Arc Works, an independent studio in Türkiye.';

const APPS = {
  airagain: {
    name: 'AirAgain: Quit Smoking & Vape',
    short: 'AirAgain',
    tagline: 'A quit smoking and vaping companion: a smoke-free counter, a 30-day quit program and money saved.',
    icon: '/assets/press/airagain-icon-512.png',
    site: '/airagain/en/',
    shots: [1, 2, 3, 4, 5].map((n) => `/assets/press/airagain-${n}.webp`),
    shotAlt: ['Home screen with the smoke-free counter and money saved', 'SOS breathing exercise for a craving',
      'Health timeline: the lungs clearing day by day', 'The 30-day quit program', 'Craving insights and triggers'],
    stores: [
      ['App Store', 'https://apps.apple.com/app/id6828166971'],
      ['Google Play', 'https://play.google.com/store/apps/details?id=com.dumansiz.app'],
    ],
    facts: [
      ['Release', '7 December 2026, iPhone and Android'],
      ['In-app purchases', 'AirAgain Plus: yearly, monthly or a one-time lifetime purchase'],
      ['Languages', '39'],
      ['Account', 'None; data stays on the phone'],
    ],
    w100: `AirAgain helps people quit smoking, vaping or both. A smoke-free counter shows the time and money saved from
the first minute, and a health timeline based on World Health Organization data shows what changes in the body. A
30-day quit program offers one short step a day, drawn from WHO, NHS and CDC guidance. When a craving hits, the SOS
screen offers a breathing exercise, a small game and the user's own reasons to quit. A slip does not reset the counter.
No account is needed and all data stays on the phone. AirAgain is a motivation tool, not a medical device.`,
    w300: `AirAgain is a quit smoking and vaping app for people who want a calm companion rather than a lecture. It
needs no account: everything the user enters stays on their phone.

Users can quit today, pick a quit day such as January 1, or cut down first with a 7, 14, 21 or 28-day plan that lowers
the daily limit a little each day. Until the quit day, the home screen counts down with short steps to get ready. For
the first 72 hours, when nicotine withdrawal is usually strongest, it shows an hour-by-hour counter, a guide to common
symptoms and a one-tap link to SOS.

The SOS screen is built for the three to five minutes a craving usually lasts: a breathing exercise, a balloon-popping
game and the user's own "why I quit" cards. On iPhone, a live countdown on the Lock Screen and in the Dynamic Island
stays with them until the craving passes. Vapers track puffs not taken and pods not bought, with a recovery timeline of
their own.

Savings grow second by second, and when cigarette prices rise the price updates automatically. A health timeline based
on World Health Organization data runs from 20 minutes to 10 years. With permission, AirAgain reads resting heart rate
and daily steps from Apple Health or Health Connect to compare the month before quitting with the latest month; the
data never leaves the phone. Insights show the user's triggers and hardest hours, and milestones bring medals, a
monthly recap and a shareable story card.

A slip does not reset the counter: the user logs it and keeps going.

The counter, the health timeline and the SOS tools work without a subscription. AirAgain Plus unlocks the full 30-day
program, all craving patterns, unlimited goals, the health data card, every theme and no ads. AirAgain is available in
39 languages. It is a motivation tool, not a medical device.`,
  },
  petiverse: {
    name: 'Petiverse: Pet Health Tracker',
    short: 'Petiverse',
    tagline: "A cat or dog's health card, the nearest vet and a lost-pet kit in one calm app, with no account.",
    icon: '/petiverse/assets/icon-512.png',
    site: '/petiverse/',
    shots: [1, 2, 6, 7, 10].map((n) => `/petiverse/assets/shots/en/${n}.webp`),
    shotAlt: ['Care screen with the pet card, vaccines and weight', 'Map of nearby vets and pet shops', 'Lost Pet Kit with a QR collar tag',
      'Family sharing, end-to-end encrypted', 'Health record with vaccines and medicines'],
    stores: [['App Store (pre-order)', 'https://apps.apple.com/app/id6758307180']],
    facts: [
      ['Release', '14 January 2027 on iPhone (pre-order open); Android to follow'],
      ['In-app purchases', 'Petiverse Plus: monthly, yearly or a one-time lifetime purchase'],
      ['Languages', '36'],
      ['Account', 'None; data stays on the phone'],
    ],
    w100: `Petiverse keeps a cat's or dog's health in one place and helps fast when it matters. Owners log vaccines,
medicines, weight and vet visits on one health card and get a reminder before each date. An emergency mode lists the
closest vets with 24/7 clinics first, next to offline first-aid cards. If a pet goes missing, the lost-pet kit makes a
poster and a QR collar tag in a minute; it is never behind the paywall. A pet assistant points to one of three
outcomes: see a vet now, today, or watch at home. No account: data stays on the phone.`,
    w300: `Petiverse is a pet health tracker for cats and dogs, built so that owners can keep everything in one place and
act quickly when something goes wrong. There is no account and no sign-in: the pet's data stays on the owner's phone,
and a backup file can be exported at any time.

The health card holds vaccines, weight, expenses, documents and notes. Vaccine templates for cats and dogs work out
the next date from the day a dose was really given. Medicine courses of one to six doses a day get a reminder at every
dose and a one-tap "given" log. A health log records vomiting, diarrhea, not eating, coughing, itching or seizures with
the time, photos and short videos to show the vet, and flags when something repeats within 24 hours.

When it matters, Petiverse shows nearby vets, pet shops, groomers, parks and shelters. Emergency mode puts the closest
vets with 24/7 clinics first, with call and directions in one tap, next to offline first-aid cards. "Is it toxic?"
answers offline for foods and plants, separately for cats and dogs.

If a pet goes missing, the lost-pet kit makes a printable poster, a ready-to-share message and a QR tag for the collar:
whoever scans it can call the owner, and the details live inside the link, never on a server. The kit is never behind
the paywall.

The pet assistant never diagnoses and never gives medicine doses: the owner picks the symptoms, or asks a short
question, and gets one of three answers: see a vet now, see a vet today, or watch at home.

Petiverse Plus adds end-to-end encrypted family sharing, so a partner or sitter sees the same pets on their own phone,
plus PDF reports, a sitter card and spending insights. Petiverse is not a veterinarian; in an emergency, owners should
contact a vet right away.`,
  },
  fluffytail: {
    name: 'Fluffytail: Squirrel Adventure',
    short: 'Fluffytail',
    tagline: 'A 3D platformer adventure for kids aged 6 to 8, with no ads and offline play.',
    icon: '/fluffytail/gen/icon/icon-512.webp',
    site: '/fluffytail/',
    shots: ['01', '02', '03', '07', '08'].map((n) => `/fluffytail/gen/shots/en/${n}-1600.webp`),
    shotAlt: ['The village and the tree house', 'Riding a dragonfly', 'Sledding down the snowy hills', 'Flying to the Moon', 'Solving a puzzle on the island'],
    stores: [['App Store (pre-order)', 'https://apps.apple.com/app/id6833829251']],
    video: 'https://www.youtube.com/watch?v=0Ahu6HM9Otw',
    facts: [
      ['Release', '17 December 2026 on iPhone and iPad (pre-order open); Android to follow'],
      ['Price', 'The first two chapters can be played without paying; one purchase unlocks the Full Adventure. No subscription, no ads'],
      ['Languages', '39'],
      ['Age', '6 to 8'],
      ['Data', 'None collected: no accounts, no tracking, no chat; works offline'],
    ],
    w100: `Fluffytail is a 3D platformer adventure for children aged 6 to 8. One stormy night, Redtail the fox carries
little Peanut away, and a brave squirrel sets off to bring her sister home: running, climbing, gliding with a spinning
tail and sledding through five worlds and sixteen chapters, all the way to the Moon. Controls are made for small hands,
foes get dizzy instead of hurt, and a bluebird shows the way when a puzzle takes too long. There are no ads, no
tracking, no accounts and no chat, and the game works offline. The first two chapters can be played before buying.`,
    w300: `Fluffytail is a 3D platformer adventure game for children aged 6 to 8, made with no ads, no tracking, no
accounts and no chat. It works offline, and purchases and links out of the game sit behind a grown-up question.

The story opens on a stormy night. Redtail the fox steals the golden acorns from the tree house and carries little
Peanut away in his sack. The player, a brave little squirrel, sets off to bring her sister home.

The journey runs through five worlds and sixteen chapters: the hazelnut hills with the Dark Forest and the Fox's Den,
a balloon ride to the Winter Land and its frozen lake, a sunny island with a coral cove and a lighthouse, Baron
Magpie's city of rooftops and a clock tower, and finally a rocket flight to the Moon, where every jump floats. Every
chapter opens like a page of a storybook.

The controls are made for small hands: a stick to run and two big buttons. The squirrel double jumps with a somersault
and spins its tail like a propeller to glide. Bosses have their own tricks, but nobody gets hurt: beaten foes get
dizzy and run off, and many become friends. Losing all hearts simply means carrying on from the last checkpoint, and a
little bluebird shows the way when a puzzle takes too long.

Along the way, children paddle across ponds, push crates onto plates, play a bird's song on mushroom drums and bring
lost chicks, owlets, kittens and bunnies home to their mothers. Golden acorns earn stars, stars unlock costumes, and
Peanut's drawings fill a sticker album.

The first two chapters can be played without paying. One single purchase unlocks the Full Adventure, chapters 3 to 16;
there is no subscription and nothing else to buy. A Winter Festival runs from 20 December to 6 January. The game is
available in 39 languages.`,
  },
};

const PRESS_CSS = `
  .apps { display: grid; gap: 14px; margin-top: 28px; }
  .app-card { display: flex; align-items: center; gap: 16px; padding: 18px 20px; border: 1px solid var(--line); border-radius: 22px; background: var(--card); color: var(--ink); text-decoration: none; }
  .app-card:hover { border-color: rgba(238, 241, 250, .35); color: var(--ink); }
  .app-card img { width: 64px; height: 64px; border-radius: 15px; flex: none; }
  .app-card b { display: block; font-size: 18px; }
  .app-card span { color: var(--muted); font-size: 15px; }
  .hero-icon { width: 96px; height: 96px; border-radius: 22px; margin-bottom: 20px; }
  .text p { white-space: normal; }
  .shots { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 14px; margin-top: 18px; }
  .shots.wide { grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); }
  .shots a { display: block; border-radius: 16px; overflow: hidden; border: 1px solid var(--line); background: var(--card); }
  .shots img { display: block; width: 100%; height: auto; }
  dl { margin-top: 12px; display: grid; grid-template-columns: max-content 1fr; gap: 8px 20px; }
  dt { color: var(--muted); }
  dd { margin: 0; }
  @media (max-width: 640px) { dl { grid-template-columns: 1fr; gap: 2px; } dd { margin-bottom: 10px; } }
`;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Paragraphs: blank lines split them, single line breaks inside one are only for this file's line length.
const paras = (text) => text.split(/\n\s*\n/).map((p) => `<p>${esc(p.replace(/\s*\n\s*/g, ' ').trim())}</p>`).join('\n');
const url = (key) => (key ? `/press/${key}/` : '/press/');

function shell(key, title, desc, body) {
  const nav = [['', 'Press kit'], ...Object.entries(APPS).map(([k, a]) => [k, a.short])]
    .map(([k, label]) => `<a href="${url(k)}"${k === key ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  const ld = { '@context': 'https://schema.org', '@type': 'WebPage', name: title, url: SITE + url(key), inLanguage: 'en',
    publisher: { '@id': SITE + '/#org' } };
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#070B1C">
<meta name="color-scheme" content="dark">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="canonical" href="${SITE}${url(key)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${SITE}${url(key)}">
<meta property="og:title" content="${esc(title.split(' | ')[0])}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:locale" content="en_US">
<meta property="og:site_name" content="Moon Arc Works">
<meta property="og:image" content="${SITE}/assets/og.png">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>${CSS}${PRESS_CSS}</style>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header>
  <div class="wrap">
    <a class="brand" href="/" aria-label="Moon Arc Works home">${MARK_SVG}Moon Arc Works</a>
    <nav aria-label="Press kit">${nav}</nav>
  </div>
</header>
<main id="main" class="wrap">
${body}
</main>
<footer>
  <div class="wrap">
    <span>© 2026 Moon Arc Works</span>
    <nav aria-label="Footer"><a href="/">Moon Arc Works</a><a href="/press/">Press kit</a><a href="/about/">About</a><a href="mailto:${MAIL}">Contact</a></nav>
  </div>
</footer>
</body>
</html>
`;
}

function indexBody() {
  const cards = Object.entries(APPS).map(([k, a]) => `<a class="app-card" href="${url(k)}"><img src="${a.icon}" alt="" width="64" height="64"><div><b>${esc(a.name)}</b><span>${esc(a.tagline)}</span></div></a>`).join('\n');
  return `<p class="kicker">Press kit</p>
<h1>Moon Arc Works <span class="serif">press kit</span></h1>
<p class="lead">Icons, screenshots, short and long descriptions and key facts for our apps and games. You are welcome to use them in coverage of our apps.</p>
<div class="apps">
${cards}
</div>
<div class="box">
<h2>About the studio</h2>
<p>${STUDIO} We make calm, useful mobile apps and games: no accounts, and data stays on the phone.</p>
<p>Press, review codes and questions: <a href="mailto:${MAIL}">${MAIL}</a></p>
</div>`;
}

function appBody(a) {
  const stores = a.stores.map(([label, href]) => `<a class="btn btn-gold" href="${href}" rel="noopener">${esc(label)}</a>`).join('');
  const video = a.video ? `<a class="btn btn-ghost" href="${a.video}" target="_blank" rel="noopener">Watch the trailer</a>` : '';
  const shots = a.shots.map((src, i) => `<a href="${src}"><img src="${src}" alt="${esc(a.shotAlt[i])}" loading="lazy"></a>`).join('\n');
  const facts = [['Developer', 'Moon Arc Works'], ...a.facts].map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('');
  return `<img class="hero-icon" src="${a.icon}" alt="${esc(a.short)} app icon" width="96" height="96">
<p class="kicker">Press kit</p>
<h1>${esc(a.name)}</h1>
<p class="lead">${esc(a.tagline)}</p>
<div class="actions">${stores}${video}<a class="btn btn-ghost" href="${a.site}">Website</a></div>
<div class="doc text">
<h2>In 100 words</h2>
${paras(a.w100)}
<h2>In 300 words</h2>
${paras(a.w300)}
</div>
<h2>Screenshots</h2>
<p class="muted">Open an image for the full size.</p>
<div class="shots${a.short === 'Fluffytail' ? ' wide' : ''}">
${shots}
</div>
<h2>Icon</h2>
<p><a href="${a.icon}">Download the app icon</a> (512 × 512)</p>
<div class="box doc">
<h2>Key facts</h2>
<dl>${facts}</dl>
</div>
<div class="box doc">
<h2>Contact</h2>
<p>${STUDIO}</p>
<p>Press, review codes and questions: <a href="mailto:${MAIL}">${MAIL}</a></p>
</div>`;
}

// Writes /press/ and /press/<app>/ and returns their sitemap entries as [url, {en}] pairs.
export function writePress() {
  const pages = [['', shell('', 'Press kit | Moon Arc Works', 'Icons, screenshots, descriptions and key facts for AirAgain, Petiverse and Fluffytail by Moon Arc Works.', indexBody())]];
  for (const [k, a] of Object.entries(APPS)) {
    pages.push([k, shell(k, `${a.short} press kit | Moon Arc Works`, `Press kit for ${a.name}: ${a.tagline}`, appBody(a))]);
  }
  const entries = [];
  for (const [k, html] of pages) {
    const file = path.join('.', url(k), 'index.html');
    fs.mkdirSync(path.dirname(file), { recursive: true });
    if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== html) fs.writeFileSync(file, html);
    entries.push([SITE + url(k), { en: SITE + url(k) }]);
  }
  return entries;
}

