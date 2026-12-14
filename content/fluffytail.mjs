// Fluffytail: Squirrel Adventure – its privacy policy, terms of use and support page, in the 34 languages of the game site.
// English and Turkish are written here; the other 32 are translations of the English, one file each in
// content/fluffytail-i18n/<code>.mjs (their words, date and the three pages). build.mjs calls writeFluffytail() and writes:
//   fluffytail/privacy/index.html  tr/fluffytail/privacy/index.html  de/fluffytail/privacy/index.html …
//   fluffytail/terms/index.html    tr/fluffytail/terms/index.html    de/fluffytail/terms/index.html …
//   fluffytail/support/index.html  tr/fluffytail/support/index.html  de/fluffytail/support/index.html …
//   (every language but English under /<code>/, lowercase: /zh-hans/fluffytail/privacy/)
//   tr/fluffytail/index.html       a small page that sends the old Turkish address to /fluffytail/tr/
// The game page itself (/fluffytail/ and /fluffytail/<lang>/ in 34 languages) is built from the game repo:
// sincap/web (Astro), copied here by sincap/web/scripts/deploy-local.sh. Its icons live in /fluffytail/gen/.
// Edit the words here, then run `node build.mjs`. The pages are plain HTML and CSS (plus the shared language menu's
// small script, assets/lang-menu.js): no cookies, no trackers.
import fs from 'node:fs';
import path from 'node:path';

import { langMenu } from './lang-menu.mjs';

const SITE = 'https://moonarcworks.com';
const MAIL = 'support@moonarcworks.com';
const UPDATED = { en: '17 December 2026', tr: '17 Aralık 2026', iso: '2026-12-17' };

// The 39 languages of the game, each in its own words (the same list as the game's language picker).
const LANGS = [
  ['en', 'English'], ['tr', 'Türkçe'], ['de', 'Deutsch'], ['fr', 'Français'], ['es', 'Español'], ['it', 'Italiano'],
  ['pt', 'Português'], ['nl', 'Nederlands'], ['pl', 'Polski'], ['cs', 'Čeština'], ['sk', 'Slovenčina'], ['hu', 'Magyar'],
  ['ro', 'Română'], ['hr', 'Hrvatski'], ['sr', 'Српски'], ['bg', 'Български'], ['el', 'Ελληνικά'], ['ru', 'Русский'],
  ['uk', 'Українська'], ['sv', 'Svenska'], ['nb', 'Norsk'], ['da', 'Dansk'], ['fi', 'Suomi'], ['ar', 'العربية'],
  ['he', 'עברית'], ['hi', 'हिन्दी'], ['th', 'ไทย'], ['vi', 'Tiếng Việt'], ['id', 'Bahasa Indonesia'], ['ms', 'Bahasa Melayu'],
  ['ja', '日本語'], ['ko', '한국어'], ['zh-Hans', '简体中文'], ['zh-Hant', '繁體中文'], ['az', 'Azərbaycanca'], ['kk', 'Қазақша'],
  ['ky', 'Кыргызча'], ['tk', 'Türkmençe'], ['uz', 'Oʻzbekcha'],
];
const langList = LANGS.map(([code, name]) => `<span lang="${code}">${name}</span>`).join(', ');
// The languages of the game site (/fluffytail/<code>/), in the order above: English and Turkish here, the rest in
// content/fluffytail-i18n/<code>.mjs. Arabic and Hebrew read right to left.
const MORE = ['de', 'fr', 'es', 'it', 'pt', 'nl', 'pl', 'cs', 'sk', 'hu', 'ro', 'hr', 'sr', 'bg', 'el', 'ru', 'uk', 'sv', 'nb',
  'da', 'fi', 'ar', 'he', 'hi', 'th', 'vi', 'id', 'ms', 'ja', 'ko', 'zh-Hans', 'zh-Hant'];
const SITE_LANGS = ['en', 'tr', ...MORE];
const RTL = new Set(['ar', 'he']);
const more = Object.fromEntries(await Promise.all(MORE.map(async (c) => [c, (await import(`./fluffytail-i18n/${c}.mjs`)).default])));

export const MARK_SVG = '<svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE7B3"/><stop offset="1" stop-color="#E39E3C"/></linearGradient></defs><path transform="translate(3 -2.3)" d="M41.723 16.552 A36 36 0 1 0 82.071 63.625 A31 31 0 0 1 41.723 16.552 Z" fill="url(#g)"/></svg>';

export const CSS = `
  @font-face { font-family: Sora; font-weight: 400; src: url(/assets/Sora-400.ttf) format('truetype'); font-display: swap; }
  @font-face { font-family: Sora; font-weight: 600; src: url(/assets/Sora-600.ttf) format('truetype'); font-display: swap; }
  @font-face { font-family: Serif; font-style: italic; src: url(/assets/InstrumentSerif-Italic.woff2) format('woff2'); font-display: swap; }
  :root { --night: #070B1C; --night-2: #11183A; --ink: #EEF1FA; --muted: #A3ADCC; --line: rgba(238, 241, 250, .12);
    --gold: #F4C36A; --gold-light: #FFE7B3; --gold-dark: #E39E3C; --card: rgba(255, 255, 255, .035); }
  * { box-sizing: border-box; margin: 0; }
  html { -webkit-text-size-adjust: 100%; }
  body { background: var(--night); color: var(--ink); font: 400 17px/1.65 Sora, system-ui, sans-serif; -webkit-font-smoothing: antialiased; overflow-x: hidden; }
  body::before { content: ""; position: fixed; inset: 0; z-index: -1; pointer-events: none;
    background: radial-gradient(60vw 45vw at 90% 0%, rgba(244, 195, 106, .09), transparent 65%),
      radial-gradient(60vw 50vw at 0% 30%, rgba(84, 104, 220, .15), transparent 65%),
      radial-gradient(50vw 40vw at 50% 110%, rgba(150, 90, 200, .10), transparent 65%); }
  a { color: var(--gold-light); text-underline-offset: 3px; }
  a:hover { color: #fff; }
  :focus-visible { outline: 2px solid var(--gold); outline-offset: 3px; border-radius: 6px; }
  ::selection { background: var(--gold); color: var(--night); }
  .serif { font-family: Serif, Georgia, serif; font-style: italic; font-weight: 400; letter-spacing: -.5px; }
  .skip { position: absolute; left: 16px; top: -60px; background: var(--gold-light); color: var(--night); padding: 10px 16px; border-radius: 999px; font-weight: 600; z-index: 10; }
  .skip:focus { top: 12px; }
  .wrap { max-width: 1000px; margin: 0 auto; padding-inline: clamp(16px, 4vw, 24px); }
  .doc { max-width: 760px; }

  header { border-bottom: 1px solid var(--line); background: rgba(7, 11, 28, .6); }
  header .wrap { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 16px; padding-block: 14px; }
  .brand { display: flex; align-items: center; gap: 10px; font-weight: 600; font-size: 16px; color: var(--ink); text-decoration: none; }
  .brand svg { width: 26px; height: 26px; }
  header nav { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; font-size: 14px; }
  header nav a { padding: 8px 12px; border-radius: 999px; color: var(--muted); text-decoration: none; }
  header nav a:hover { color: var(--ink); background: rgba(255, 255, 255, .06); }
  header nav a[aria-current="page"] { color: var(--ink); background: rgba(255, 255, 255, .08); }
  .lm { --lm-bg: var(--night-2); --lm-btn: rgba(255, 255, 255, .06); --lm-fg: var(--ink); --lm-muted: var(--muted); --lm-line: var(--line);
    --lm-hover: rgba(255, 255, 255, .08); --lm-on: rgba(244, 195, 106, .16); --lm-on-fg: var(--gold-light); --lm-field: rgba(0, 0, 0, .25); --lm-shadow: rgba(0, 0, 0, .6); margin-inline-start: 4px; }

  main { padding-block: 56px 80px; }
  .kicker { font-size: 13px; letter-spacing: 3px; text-transform: uppercase; color: var(--gold); margin-bottom: 14px; }
  h1 { font-weight: 600; font-size: clamp(34px, 6vw, 60px); line-height: 1.05; letter-spacing: -1.5px; }
  h1 .serif { color: var(--gold-light); font-size: 1.08em; }
  h2 { font-weight: 600; font-size: clamp(24px, 3.4vw, 32px); line-height: 1.2; letter-spacing: -.5px; margin: 48px 0 14px; }
  h3 { font-weight: 600; font-size: 19px; margin: 26px 0 6px; }
  p, ul, ol { margin-top: 12px; }
  ul, ol { padding-inline-start: 1.3em; }
  li + li { margin-top: 6px; }
  .lead { margin-top: 18px; color: var(--muted); font-size: clamp(17px, 2vw, 20px); max-width: 34em; }
  .muted { color: var(--muted); }
  .updated { margin-top: 10px; color: var(--muted); font-size: 15px; }
  .box { margin-top: 28px; padding: 22px 24px; border: 1px solid var(--line); border-radius: 22px; background: var(--card); }
  .box h2 { margin-top: 0; font-size: 21px; }
  .box ul { margin-top: 8px; }

  .btn { display: inline-flex; align-items: center; gap: 10px; min-height: 50px; padding: 0 24px; border-radius: 999px; font-weight: 600; font-size: 15px; text-decoration: none; }
  .btn svg { width: 18px; height: 18px; fill: currentColor; flex: none; }
  .btn-gold { background: linear-gradient(100deg, var(--gold-light), var(--gold-dark)); color: var(--night); }
  .btn-gold:hover { color: var(--night); filter: brightness(1.06); }
  .btn-ghost { border: 1px solid var(--line); background: rgba(255, 255, 255, .04); color: var(--ink); }
  .btn-ghost:hover { border-color: rgba(238, 241, 250, .35); color: var(--ink); }
  .actions { margin-top: 28px; display: flex; flex-wrap: wrap; gap: 12px; }
  .soon { cursor: default; }
  .soon small { font-weight: 400; color: var(--muted); font-size: 13px; }

  .kicker { display: flex; align-items: center; gap: 12px; }
  .kicker-icon { width: 40px; height: 40px; border-radius: 10px; flex: none; }

  /* Support page */
  details { border: 1px solid var(--line); border-radius: 18px; background: var(--card); margin-top: 12px; }
  summary { cursor: pointer; padding: 16px 20px; font-weight: 600; list-style: none; display: flex; justify-content: space-between; gap: 16px; }
  summary::-webkit-details-marker { display: none; }
  summary::after { content: "+"; color: var(--gold); font-size: 22px; line-height: 1; flex: none; }
  details[open] summary::after { content: "–"; }
  details > div { padding: 0 20px 18px; color: #D3D8EA; }
  details > div > :first-child { margin-top: 0; }
  .langs { font-size: 15px; color: var(--muted); }

  footer { border-top: 1px solid var(--line); padding: 26px 0 36px; font-size: 14px; color: var(--muted); }
  footer .wrap { display: flex; flex-wrap: wrap; gap: 12px 26px; justify-content: space-between; }
  footer nav { display: flex; flex-wrap: wrap; gap: 8px 20px; }
  footer a { color: var(--muted); text-decoration: none; }
  footer a:hover { color: var(--ink); }

  @media (max-width: 640px) {
    main { padding-block: 36px 60px; }
    .btn { width: 100%; justify-content: center; }
  }
`;

/* ---------------------------------------------------------------- words ---------------------------------------------------------------- */

const T = {
  en: {
    locale: 'en_US', base: '', language: 'Language',
    game: 'Fluffytail: Squirrel Adventure', gameHtml: 'Fluffytail: <span class="serif">Squirrel Adventure</span>',
    skip: 'Skip to content', home: 'Moon Arc Works home', nav: { game: 'Game', privacy: 'Privacy', terms: 'Terms', support: 'Support' },
    foot: { studio: 'Moon Arc Works', contact: 'Contact', label: 'Footer' },
    pages: {
      game: {
        title: 'Fluffytail: Squirrel Adventure – a 3D adventure for kids | Moon Arc Works',
        desc: 'A 3D squirrel adventure for kids aged 6–8: run, climb and glide through five worlds to bring Peanut home. No ads, no tracking, works offline. Coming soon to iPhone, iPad and Android.',
      },
      privacy: {
        title: 'Privacy Policy – Fluffytail: Squirrel Adventure | Moon Arc Works',
        desc: 'Fluffytail: Squirrel Adventure collects no personal data: no ads, no analytics, no tracking, no accounts. Saves stay on the device.',
      },
      terms: {
        title: 'Terms of Use – Fluffytail: Squirrel Adventure | Moon Arc Works',
        desc: 'Terms of use for parents: the licence, the one-time Full Adventure purchase, Family Sharing, refunds through Apple or Google, and your consumer rights.',
      },
      support: {
        title: 'Support – Fluffytail: Squirrel Adventure | Moon Arc Works',
        desc: 'Help for parents: restore the Full Adventure, Family Sharing, deleting the save, languages and device requirements for Fluffytail: Squirrel Adventure.',
      },
    },
  },
  tr: {
    locale: 'tr_TR', base: '/tr', language: 'Dil',
    game: 'Fluffytail: Sincap Macerası', gameHtml: 'Fluffytail: <span class="serif">Sincap Macerası</span>',
    skip: 'İçeriğe geç', home: 'Moon Arc Works ana sayfa', nav: { game: 'Oyun', privacy: 'Gizlilik', terms: 'Koşullar', support: 'Destek' },
    foot: { studio: 'Moon Arc Works', contact: 'İletişim', label: 'Alt bilgi' },
    pages: {
      game: {
        title: 'Fluffytail: Sincap Macerası – çocuklar için 3D macera | Moon Arc Works',
        desc: '6–8 yaş çocuklar için 3D sincap macerası: beş dünyada koş, tırman, süzül ve Fıstık\'ı eve getir. Reklam yok, takip yok, internetsiz oynanır. Yakında iPhone, iPad ve Android\'de.',
      },
      privacy: {
        title: 'Gizlilik Politikası – Fluffytail: Sincap Macerası | Moon Arc Works',
        desc: 'Fluffytail: Sincap Macerası hiçbir kişisel veri toplamaz: reklam yok, analiz yok, takip yok, hesap yok. Kayıtlar cihazda kalır.',
      },
      terms: {
        title: 'Kullanım Koşulları – Fluffytail: Sincap Macerası | Moon Arc Works',
        desc: 'Ebeveynler için kullanım koşulları: lisans, tek seferlik Tam Macera satın alması, Aile Paylaşımı, Apple ya da Google üzerinden iade ve tüketici hakların.',
      },
      support: {
        title: 'Destek – Fluffytail: Sincap Macerası | Moon Arc Works',
        desc: 'Ebeveynler için yardım: Tam Macera\'yı geri yükleme, Aile Paylaşımı, kaydı silme, diller ve cihaz gereksinimleri.',
      },
    },
  },
};

const mail = `<a href="mailto:${MAIL}">${MAIL}</a>`;
const KICKER_ICON = '<img class="kicker-icon" src="/fluffytail/gen/icon/icon-256.webp" alt="" width="40" height="40">';

/* ----- Privacy policy ----- */
// Written against Apple guidelines 1.3 and 5.1.1(i)/5.1.4 and Google Play's User Data and Families policies:
// what is collected (nothing) and how, all uses, third parties and equal protection, retention and deletion,
// how to revoke consent or ask for deletion, developer name and privacy contact, children's laws (COPPA, GDPR, KVKK).
// Text approved by Furkan on 23 Nov 2026 (~/research/legal-drafts-2026-11-22/), checked against the 1.0.2 build:
// the purchase plugin asks the store on the device at every start (owned purchases, local price), the bin deletes
// only the current save slot, Android backs up the saves, settings and shop.json only (addons/families_manifest).
const privacyBody = {
  en: (p) => `
  <p class="kicker">${KICKER_ICON}${T.en.game}</p>
  <h1>Privacy Policy</h1>
  <p class="updated">Last updated: <time datetime="${UPDATED.iso}">${UPDATED.en}</time></p>

  <div class="box">
    <h2>In short</h2>
    <ul>
      <li>The game collects <strong>no personal data</strong> from anyone, children included.</li>
      <li>No ads, no analytics, no tracking, no accounts and no chat. The game plays offline and sends nothing to us or to anyone else.</li>
      <li>Progress and settings are saved only on your device (and in your own iCloud or Google backup, if you use one), and you can delete them at any time.</li>
      <li>The one optional purchase is handled by Apple or Google. Only for that does the game talk to the App Store or Google Play on the device. We never see any payment details.</li>
    </ul>
  </div>

  <h2>Who we are and how to reach us</h2>
  <p><strong>${T.en.game}</strong> (in Turkish <span lang="tr">Fluffytail: Sincap Macerası</span>; "the game") is developed and published by <strong>Moon Arc Works</strong> ("we", "us"). The only personal data that ever reaches us is e-mail you send us, and Moon Arc Works is responsible for it (the "controller" under the GDPR, the "<span lang="tr">veri sorumlusu</span>" under Türkiye's KVKK). For anything about privacy, write to ${mail}.</p>
  <p>This policy covers the game on iPhone, iPad and Android, and these web pages.</p>

  <h2>What the game collects</h2>
  <p><strong>Nothing.</strong> The game does not collect, store on our side, use, share or sell any personal data. In particular it:</p>
  <ul>
    <li>never asks for a name, age, birthday, e-mail address, phone number, photo, voice or location, and has no place to type them;</li>
    <li>has no accounts, no sign-in, no chat, no friends list, no leaderboards and no way to share anything with other players;</li>
    <li>shows no ads and contains no advertising, analytics, crash-reporting, social-media or tracking software (SDKs) from anyone;</li>
    <li>does not read the advertising identifier (IDFA or Android advertising ID) or any other device identifier;</li>
    <li>sends nothing to us or to anyone else, and has no servers of ours to talk to. Its only connection is to the App Store or Google Play on the device, for the purchase described below: when the game starts, to check whether the Full Adventure has been bought and to show its price in your currency, and when a grown-up buys or restores it. Without a connection the game plays just the same.</li>
  </ul>

  <h2>What stays on your device</h2>
  <p>To let your child carry on where they left off, the game saves a few things in its own private storage on the device:</p>
  <ul>
    <li>progress, for up to three children (one save slot each): chapters reached, golden acorns, stars, costumes and stickers;</li>
    <li>settings: music and sound volume, vibration, controls and language;</li>
    <li>whether the Full Adventure is unlocked;</li>
    <li>pictures taken with the game's photo mode. They stay inside the game; they are not added to your photo library.</li>
  </ul>
  <p>None of this is sent to us or to anyone else, and none of it identifies your child.</p>
  <ul>
    <li><strong>iPhone and iPad:</strong> if you use iCloud Backup or back up to a computer, Apple's backup may include the game's saves <strong>and photo-mode pictures</strong> under your own account. We have no access to it.</li>
    <li><strong>Android:</strong> if backup is turned on, Google's backup may include the saves, the settings and whether the Full Adventure is unlocked (never the photos) under your own Google account. We have no access to it either.</li>
  </ul>

  <h2>How long data is kept and how to delete it</h2>
  <p>Saves stay on the device until you delete them. We keep nothing about you or your child, because nothing reaches us from the game.</p>
  <ul>
    <li><strong>Start over:</strong> on the main menu, tap the gear (Settings), then the bin (Delete save), and answer the grown-up question. This erases the progress of the child playing now; the other saves stay, and the Full Adventure stays unlocked.</li>
    <li><strong>Delete everything:</strong> delete the game from the device. This removes the saves, the settings and any photo-mode pictures. A purchase is never lost: it stays with your Apple ID or Google account and can be restored (see <a href="${p.support}">Support</a>).</li>
  </ul>
  <p>Since the game collects no personal data, there is no consent to give or take back. If you have ever e-mailed us, you can ask us to delete those messages at any time (see below).</p>

  <h2>Purchases</h2>
  <p>The first two chapters can be played without buying. One optional, one-time purchase, the Full Adventure, unlocks the rest. Buying or restoring it first asks a grown-up question.</p>
  <ul>
    <li>The purchase is made through Apple's App Store or Google Play. Apple or Google handle the payment under their own privacy policies (<a href="https://www.apple.com/legal/privacy/">Apple</a>, <a href="https://policies.google.com/privacy">Google</a>).</li>
    <li>For this, the game contains Apple's and Google's purchase components, through an open-source plugin. They talk only to the store: when the game starts (to check the purchase and fetch its price) and when buying or restoring.</li>
    <li><strong>Android:</strong> Google's purchase library (Google Play Billing) itself requests the internet permission. Google may receive technical diagnostics about how that library runs, under Google's own privacy policy. This goes to Google, never to us.</li>
    <li>We never see your name, account, card or any other payment details. The game only learns from the store on the device whether the Full Adventure has been bought, and its price. Apple and Google send us sales reports that do not identify you.</li>
  </ul>

  <h2>Third parties</h2>
  <p>We do not share, sell or rent any data, and no data about you or your child goes from the game to us or to any other third party. The game is built with the open-source Godot engine, which sends nothing. Should this ever change, any partner would have to protect data at least as well as this policy and the Apple and Google rules for children's apps require, and we would update this policy and the store privacy labels first.</p>
  <p>If you have turned on sharing with app developers in your device's settings, Apple or Google may show us anonymous crash and performance reports (for example the device model, the system version and where the game stopped). Apple and Google collect these under their own policies; they do not identify you or your child, and we use them only to fix bugs. You can turn this off at any time: on iPhone and iPad in Settings › Privacy &amp; Security › Analytics &amp; Improvements, and on Android in your device's usage and diagnostics settings.</p>

  <h2>Children's privacy</h2>
  <p>Fluffytail is made for children aged 6 to 8 and is meant for the App Store's Kids Category and Google Play's Families programme. We follow the US Children's Online Privacy Protection Act (COPPA), the EU and UK GDPR rules for children's data, and similar laws such as Türkiye's KVKK. Because the game collects no personal information, it never needs to ask a child or a parent for personal details or consent.</p>
  <p>A child cannot type in personal details, share pictures, talk to other players or leave the game by tapping a link. Buying, restoring a purchase, deleting the save and anything that leads out of the game (including this policy and the store's rating page) sit behind a question meant for adults.</p>

  <h2>If you write to us</h2>
  <p><strong>What:</strong> your e-mail address and what you write.<br><strong>Why and legal basis:</strong> to answer you (GDPR Art. 6(1)(b) and (f), KVKK Art. 5(2)(c) and (f)).</p>
  <p>We use it only to answer you; we never add you to a mailing list or share your message. Our e-mail reaches us through our providers: Cloudflare, Inc. (US), which forwards mail sent to our address, and Google (US, Ireland), which hosts the mailbox, each under its own privacy policy. This means your e-mail is transferred outside Türkiye and the EEA, to the US. From Türkiye, the transfer is necessary to answer your request (KVKK Art. 9(6)(b)). From the EEA and the UK, it relies on the adequacy decision for the EU-U.S. Data Privacy Framework or on the EU standard contractual clauses.</p>
  <p>We delete support conversations when they are no longer needed, at the latest 12 months after the last message, and sooner if you ask. <strong>Children: please ask a grown-up to write to us for you.</strong></p>

  <h2>Your rights</h2>
  <p>Depending on where you live (for example under the GDPR, the UK GDPR, KVKK, COPPA or US state laws), you or your child's parent or guardian may ask whether we process personal data about you, why, and who receives it; have it corrected or deleted or its processing restricted; object to its use; ask for a copy; and claim compensation if unlawful processing caused you damage.</p>
  <p>For the game the answer is simple: we hold none. For e-mails you sent us, write to ${mail} and we will reply <strong>within 30 days</strong>, free of charge.</p>
  <p><strong>Complaints:</strong></p>
  <ul>
    <li>In the EEA: to the data protection authority where you live or work (<a href="https://www.edpb.europa.eu/about-edpb/about-edpb/members_en">list</a>).</li>
    <li>In the UK: to the <a href="https://ico.org.uk">ICO</a>.</li>
    <li>In the US: to the Federal Trade Commission (FTC) or your state attorney general.</li>
    <li>In Türkiye: you must first apply to us (KVKK Art. 13). If we refuse, if you find our answer insufficient, or if we don't answer within 30 days, you can complain to the <a href="https://www.kvkk.gov.tr">Personal Data Protection Board</a> within 30 days of learning our answer, and in any case within 60 days of your application (KVKK Art. 14).</li>
  </ul>

  <h2>Security</h2>
  <p>Saves are kept in the game's private storage, which the operating system shields from other apps. Payments run through Apple's and Google's own secure systems, and our e-mail travels over encrypted connections.</p>

  <h2>These web pages</h2>
  <p>moonarcworks.com uses no cookies, no analytics and no trackers. It is hosted on GitHub Pages (GitHub, Inc., US) and delivered through Cloudflare; like any web server, they may keep short-lived technical logs, such as IP addresses, to keep the site secure and running. Our pages remember a few choices, such as the language you picked, in your own browser; that never leaves your device.</p>

  <h2>Changes to this policy</h2>
  <p>If we change this policy, we will update this page and the date at the top. If we ever wanted the game to collect any data, we would change this policy and the store privacy labels before that update reached you, and ask for a parent's verifiable consent wherever the law requires it.</p>

  <h2>Contact</h2>
  <p>Moon Arc Works<br>${mail}</p>`,
  tr: (p) => `
  <p class="kicker">${KICKER_ICON}<span lang="en">Fluffytail</span>: Sincap Macerası</p>
  <h1>Gizlilik Politikası</h1>
  <p class="updated">Son güncelleme: <time datetime="${UPDATED.iso}">${UPDATED.tr}</time></p>

  <div class="box">
    <h2>Kısaca</h2>
    <ul>
      <li>Oyun, çocuklar dahil hiç kimseden <strong>hiçbir kişisel veri toplamaz</strong>.</li>
      <li>Reklam, analiz, takip, hesap ve sohbet yok. Oyun internetsiz oynanır; ne bize ne de başka birine bir şey gönderir.</li>
      <li>İlerleme ve ayarlar yalnızca cihazında (ve kullanıyorsan kendi iCloud ya da Google yedeğinde) saklanır. İstediğin zaman silebilirsin.</li>
      <li>İsteğe bağlı tek satın almayı Apple ya da Google yapar. Oyun yalnızca bunun için cihazdaki App Store'la ya da Google Play'le konuşur. Ödeme bilgilerini hiçbir zaman görmeyiz.</li>
    </ul>
  </div>

  <h2>Biz kimiz, bize nasıl ulaşırsın</h2>
  <p><strong>${T.tr.game}</strong>'nı (İngilizcesi <span lang="en">Fluffytail: Squirrel Adventure</span>; "oyun") <strong>Moon Arc Works</strong> geliştirir ve yayınlar ("biz"). Bize ulaşan tek kişisel veri, bize yazdığın e-postalardır. Bunların sorumlusu (KVKK'daki adıyla veri sorumlusu, GDPR'daki adıyla <span lang="en">controller</span>) Moon Arc Works'tür. Gizlilikle ilgili her soru için: ${mail}.</p>
  <p>Bu politika oyunun iPhone, iPad ve Android sürümlerini ve bu web sayfalarını kapsar.</p>

  <h2>Oyun neleri toplar</h2>
  <p><strong>Hiçbir şey.</strong> Oyun hiçbir kişisel veriyi toplamaz, bizim tarafımızda saklamaz, kullanmaz, paylaşmaz ya da satmaz. Özellikle:</p>
  <ul>
    <li>ad, yaş, doğum tarihi, e-posta, telefon numarası, fotoğraf, ses ya da konum sormaz; bunları yazacak bir yeri de yoktur;</li>
    <li>hesap, giriş, sohbet, arkadaş listesi, skor tablosu ya da başka oyuncularla bir şey paylaşma yolu yoktur;</li>
    <li>reklam göstermez; hiçbir şirketin reklam, analiz, hata raporlama, sosyal medya ya da takip yazılımını (SDK) içermez;</li>
    <li>reklam kimliğini (IDFA ya da Android reklam kimliği) veya başka bir cihaz kimliğini okumaz;</li>
    <li>ne bize ne de başka birine bir şey gönderir; konuşacağı bir sunucumuz da yoktur. Tek bağlantısı, aşağıda anlatılan satın alma için cihazdaki App Store ya da Google Play'ledir: oyun açılırken Tam Macera'nın alınıp alınmadığına bakmak ve fiyatını senin para biriminde göstermek için, bir de bir büyük Tam Macera'yı satın aldığında ya da geri yüklediğinde. Bağlantı yoksa oyun aynen oynanır.</li>
  </ul>

  <h2>Cihazında kalanlar</h2>
  <p>Çocuğun kaldığı yerden devam edebilsin diye oyun birkaç şeyi cihazdaki kendi özel alanına kaydeder:</p>
  <ul>
    <li>en fazla üç çocuğun ilerlemesi (her birine bir kayıt yuvası): açılan bölümler, altın palamutlar, yıldızlar, kostümler ve çıkartmalar;</li>
    <li>ayarlar: müzik ve ses düzeyi, titreşim, kontroller ve dil;</li>
    <li>Tam Macera'nın açık olup olmadığı;</li>
    <li>oyunun fotoğraf modunda çekilen resimler. Bunlar oyunun içinde kalır, fotoğraf arşivine eklenmez.</li>
  </ul>
  <p>Bunların hiçbiri bize ya da başka birine gönderilmez ve hiçbiri çocuğunun kim olduğunu göstermez.</p>
  <ul>
    <li><strong>iPhone ve iPad:</strong> iCloud Yedekleme kullanıyorsan ya da bilgisayara yedek alıyorsan, Apple'ın yedeği oyun kayıtlarını <strong>ve fotoğraf modu resimlerini</strong> senin hesabının altında içerebilir. Biz buna erişemeyiz.</li>
    <li><strong>Android:</strong> Yedekleme açıksa Google'ın yedeği kayıtları, ayarları ve Tam Macera'nın açık olup olmadığını (fotoğrafları asla) senin Google hesabının altında içerebilir. Buna da erişemeyiz.</li>
  </ul>

  <h2>Veriler ne kadar kalır, nasıl silinir</h2>
  <p>Kayıtlar sen silene kadar cihazda kalır. Bizde senin ya da çocuğunun hakkında hiçbir bilgi tutulmaz, çünkü oyundan bize hiçbir şey ulaşmaz.</p>
  <ul>
    <li><strong>Baştan başlamak:</strong> Ana menüde dişliye (Ayarlar), sonra çöp kutusuna (Kaydı sil) dokun ve ebeveyn sorusunu cevapla. Bu, o an oynayan çocuğun ilerlemesini siler; öbür kayıtlar kalır ve Tam Macera açık kalır.</li>
    <li><strong>Her şeyi silmek:</strong> Oyunu cihazdan sil. Bu kayıtları, ayarları ve fotoğraf modu resimlerini kaldırır. Satın alma hiçbir zaman kaybolmaz: Apple kimliğinde ya da Google hesabında kalır ve geri yüklenebilir (bkz. <a href="${p.support}">Destek</a>).</li>
  </ul>
  <p>Oyun kişisel veri toplamadığı için verilecek ya da geri alınacak bir onay yoktur. Bize daha önce e-posta yazdıysan, bu mesajların silinmesini istediğin zaman isteyebilirsin (aşağıya bak).</p>

  <h2>Satın almalar</h2>
  <p>İlk iki bölüm satın almadan oynanır. İsteğe bağlı, tek seferlik bir satın alma olan Tam Macera geri kalanını açar. Satın almadan ya da geri yüklemeden önce bir ebeveyn sorusu çıkar.</p>
  <ul>
    <li>Satın alma Apple'ın App Store'u ya da Google Play üzerinden yapılır. Ödemeyi Apple ya da Google kendi gizlilik politikalarına göre işler (<a href="https://www.apple.com/tr/legal/privacy/">Apple</a>, <a href="https://policies.google.com/privacy?hl=tr">Google</a>).</li>
    <li>Bunun için oyunda, açık kaynaklı bir eklenti aracılığıyla, Apple'ın ve Google'ın satın alma bileşenleri vardır. Yalnızca mağazayla konuşurlar: oyun açılırken (satın almaya bakmak ve fiyatı almak için) ve satın alırken ya da geri yüklerken.</li>
    <li><strong>Android:</strong> Google'ın satın alma kütüphanesi (Google Play Billing) internet iznini kendisi ister. Google, bu kütüphanenin çalışmasıyla ilgili teknik tanılama bilgilerini kendi gizlilik politikasına göre alabilir. Bu bilgiler Google'a gider, bize gelmez.</li>
    <li>Adını, hesabını, kartını ya da başka bir ödeme bilgisini hiçbir zaman görmeyiz. Oyun cihazdaki mağazadan yalnızca Tam Macera'nın alınıp alınmadığını ve fiyatını öğrenir. Apple ve Google bize kim olduğunu göstermeyen satış raporları gönderir.</li>
  </ul>

  <h2>Üçüncü taraflar</h2>
  <p>Hiçbir veriyi paylaşmayız, satmayız ya da kiralamayız. Oyundan bize ya da başka bir üçüncü tarafa senin ya da çocuğunun hakkında veri gitmez. Oyun açık kaynaklı Godot motoruyla yapılmıştır ve Godot hiçbir şey göndermez. Bu bir gün değişirse, her iş ortağının verileri en az bu politikanın ve Apple ile Google'ın çocuk uygulamaları kurallarının istediği kadar koruması gerekir. Önce bu politikayı ve mağazalardaki gizlilik bilgilerini güncelleriz.</p>
  <p>Cihaz ayarlarında uygulama geliştiricileriyle paylaşımı açtıysan, Apple ya da Google bize anonim çökme ve performans raporları gösterebilir (ör. cihaz modeli, sistem sürümü ve oyunun nerede durduğu). Bunları Apple ve Google kendi politikalarına göre toplar. Senin ya da çocuğunun kim olduğunu göstermezler ve biz yalnızca hataları düzeltmek için kullanırız. İstediğin zaman kapatabilirsin: iPhone ve iPad'de Ayarlar › Gizlilik ve Güvenlik › Analiz ve İyileştirmeler'den, Android'de cihazın kullanım ve teşhis ayarlarından.</p>

  <h2>Çocukların gizliliği</h2>
  <p>Fluffytail 6–8 yaş çocuklar için yapılmıştır. App Store'un Çocuklar kategorisi ve Google Play'in Aile programı için hazırlanmıştır. ABD'nin Çocukların Çevrimiçi Gizliliğini Koruma Yasası'na (COPPA), AB ve Birleşik Krallık GDPR'ının çocuk verileri kurallarına ve Türkiye'deki KVKK gibi benzer yasalara uyarız. Oyun kişisel bilgi toplamadığı için ne çocuktan ne de ebeveynden kişisel bilgi ya da onay istemesi gerekir.</p>
  <p>Çocuk kişisel bilgi yazamaz, resim paylaşamaz, başka oyuncularla konuşamaz ve bir bağlantıya dokunarak oyundan çıkamaz. Satın alma, satın alımı geri yükleme, kaydı silme ve oyunun dışına götüren her şey (bu politika ve mağazada puan verme sayfası dahil) yetişkinler için bir sorunun arkasındadır.</p>

  <h2>Bize yazarsan</h2>
  <p><strong>Ne:</strong> E-posta adresin ve yazdıkların.<br><strong>Neden ve hukuki sebep:</strong> Sana cevap vermek (KVKK md. 5/2-c ve 5/2-f, GDPR md. 6/1-b ve 6/1-f).</p>
  <p>Bunları yalnızca sana cevap vermek için kullanırız. Seni hiçbir listeye eklemeyiz, mesajını kimseyle paylaşmayız. E-postalarımız bize hizmet sağlayıcılarımız üzerinden ulaşır: Cloudflare, Inc. (ABD) adresimize gelen postayı yönlendirir, Google (ABD, İrlanda) posta kutusunu barındırır. Her biri kendi gizlilik politikasına göre çalışır. Bu yüzden e-postan Türkiye ve AEA dışına, ABD'ye aktarılır. Bu aktarım, cevap verebilmemiz için isteğin üzerine zorunludur (KVKK md. 9/6-b). AEA ve Birleşik Krallık'tan aktarımda AB-ABD Veri Gizliliği Çerçevesi kapsamındaki yeterlilik kararına ya da AB standart sözleşme hükümlerine dayanılır.</p>
  <p>Destek yazışmalarını artık gerekmediğinde, en geç son mesajdan 12 ay sonra, istersen daha önce sileriz. <strong>Çocuklar: lütfen bize senin yerine bir büyüğün yazsın.</strong></p>

  <h2>Hakların</h2>
  <p>Yaşadığın yere göre (ör. KVKK, GDPR, Birleşik Krallık GDPR'ı, COPPA ya da ABD eyalet yasaları kapsamında) sen ya da çocuğunun ebeveyni veya vasisi; hakkınızda kişisel veri işleyip işlemediğimizi, hangi amaçla işlediğimizi ve kimlere aktardığımızı sorabilir, verinin düzeltilmesini, silinmesini ya da işlemenin kısıtlanmasını isteyebilir, kullanılmasına itiraz edebilir, bir kopyasını isteyebilir ve kanuna aykırı işleme nedeniyle zarara uğradıysanız giderilmesini isteyebilirsiniz.</p>
  <p>Oyun için cevap basit: hiçbir veri tutmuyoruz. Bize gönderdiğin e-postalar için ${mail} adresine yaz. <strong>En geç 30 gün içinde</strong>, ücretsiz cevap veririz.</p>
  <p><strong>Şikâyet:</strong></p>
  <ul>
    <li>Türkiye'de: Önce bize başvurman gerekir (KVKK md. 13). İsteğin reddedilirse, cevabı yetersiz bulursan ya da 30 gün içinde cevap alamazsan, cevabı öğrendiğin tarihten itibaren 30 gün ve her hâlde başvurudan itibaren 60 gün içinde <a href="https://www.kvkk.gov.tr">Kişisel Verileri Koruma Kurulu</a>'na şikâyette bulunabilirsin (KVKK md. 14).</li>
    <li>AEA'da: Yaşadığın ya da çalıştığın ülkenin veri koruma kurumuna (<a href="https://www.edpb.europa.eu/about-edpb/about-edpb/members_en">liste</a>).</li>
    <li>Birleşik Krallık'ta: <a href="https://ico.org.uk"><span lang="en">ICO</span></a>.</li>
    <li>ABD'de: ABD Federal Ticaret Komisyonu'na (FTC) ya da eyaletinin başsavcılığına.</li>
  </ul>

  <h2>Güvenlik</h2>
  <p>Kayıtlar oyunun, işletim sisteminin diğer uygulamalardan koruduğu özel alanında tutulur. Ödemeler Apple'ın ve Google'ın kendi güvenli sistemlerinden geçer. E-postalarımız şifreli bağlantılarla iletilir.</p>

  <h2>Bu web sayfaları</h2>
  <p>moonarcworks.com çerez, analiz ya da takip aracı kullanmaz. Site GitHub Pages'te (GitHub, Inc., ABD) barındırılır ve Cloudflare üzerinden sunulur. Her web sunucusu gibi bunlar da siteyi güvenli ve çalışır tutmak için IP adresi gibi kısa ömürlü teknik kayıtlar tutabilir. Sayfalarımız seçtiğin dil gibi birkaç tercihi kendi tarayıcında hatırlar. Bu bilgi cihazından çıkmaz.</p>

  <h2>Bu politikadaki değişiklikler</h2>
  <p>Bu politikayı değiştirirsek bu sayfayı ve üstteki tarihi güncelleriz. Oyunun bir gün herhangi bir veri toplaması gerekirse, o güncelleme sana ulaşmadan önce bu politikayı ve mağazalardaki gizlilik bilgilerini değiştirir, yasanın gerektirdiği her yerde ebeveynin doğrulanabilir onayını isteriz.</p>

  <h2>İletişim</h2>
  <p>Moon Arc Works<br>${mail}</p>`,
};

/* ----- Terms of use ----- */
// For parents (Furkan 23 Nov 2026: a short terms page next to Apple's EULA; draft in ~/research/legal-drafts-2026-11-22/).
const termsBody = {
  en: (p) => `
  <p class="kicker">${KICKER_ICON}${T.en.game}</p>
  <h1>Terms of Use</h1>
  <p class="updated">Last updated: <time datetime="${UPDATED.iso}">${UPDATED.en}</time></p>
  <p class="lead">These terms are for parents and guardians.</p>

  <h2>Who provides the game</h2>
  <p><strong>${T.en.game}</strong> ("the game") is developed and published by <strong>Moon Arc Works</strong> ("we", "us"). For any question: ${mail}.</p>
  <p>By downloading the game or letting your child play it, you agree to these terms. If you downloaded the game from the App Store, Apple's <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Standard End User License Agreement</a> also applies, and these terms add to it. The <a href="${p.privacy}">Privacy Policy</a> explains that the game collects no personal data.</p>

  <h2>Licence to use</h2>
  <p>We give you a personal, non-transferable, non-exclusive licence for your family to play the game on your devices for personal, non-commercial purposes. The game's code, characters, artwork, music and text belong to us. Don't copy, modify, reverse-engineer or resell it, except where the law expressly allows. Open-source components and fonts in the game are under their own licences, listed on the game's Settings › Licences page.</p>

  <h2>The first chapters and the Full Adventure</h2>
  <ul>
    <li>The first two chapters can be played without buying. There are no ads and no subscription.</li>
    <li>The <strong>Full Adventure</strong> is an optional, one-time purchase that unlocks the remaining chapters. Its price is shown in the store in your currency before you buy. Payment is charged to your Apple or Google account when you confirm the purchase.</li>
    <li>Buying and restoring sit behind a question meant for adults. You can also turn on Apple's Ask to Buy or Google Family Link approvals.</li>
    <li>The purchase stays with your Apple ID or Google account and can be restored on a new device. On iPhone and iPad it can be shared with your family through Apple Family Sharing.</li>
    <li>Purchases are made with Apple or Google. <strong>Refunds and withdrawal requests</strong> go through them, under their rules and the law: <a href="https://reportaproblem.apple.com/">Apple</a>, <a href="https://support.google.com/googleplay/answer/2479637">Google Play</a>. If something goes wrong, write to us and we'll help.</li>
  </ul>

  <h2>Updates and availability</h2>
  <p>We work to keep the game running well, but we can't promise it will be error-free. Updates may add or change content. We won't take back content of a Full Adventure you have bought. The game plays offline; only buying and restoring need a connection to the store.</p>

  <h2>Liability</h2>
  <p>To the extent the law allows, the game is provided "as is". To the extent the law allows, we are not liable for indirect losses arising from use of the game. This limit does not apply to damage we cause intentionally or through gross negligence, to harm to life or health, or to any other liability the law does not allow us to limit. Please keep an eye on screen time and on your child's surroundings while they play.</p>

  <h2>Your consumer rights</h2>
  <p><strong>Nothing in these terms removes or limits the rights you have as a consumer under the law.</strong></p>

  <h2>Governing law</h2>
  <p>These terms are governed by the laws of the Republic of Türkiye. If you are a consumer, the mandatory consumer protection rules of the country where you live still apply, and you can go to the courts of your own country. In Türkiye you can also apply to consumer arbitration committees and consumer courts. If something goes wrong, please write to us first; most problems are solved quickly that way.</p>

  <h2>Changes to these terms</h2>
  <p>We may update these terms. The date at the top shows the latest version. If you keep using the game after a change, you accept the new version.</p>

  <h2>Contact</h2>
  <p>Moon Arc Works<br>${mail}</p>`,
  tr: (p) => `
  <p class="kicker">${KICKER_ICON}<span lang="en">Fluffytail</span>: Sincap Macerası</p>
  <h1>Kullanım Koşulları</h1>
  <p class="updated">Son güncelleme: <time datetime="${UPDATED.iso}">${UPDATED.tr}</time></p>
  <p class="lead">Bu koşullar ebeveynler ve vasiler içindir.</p>

  <h2>Kim sunuyor</h2>
  <p><strong>${T.tr.game}</strong>'nı ("oyun") <strong>Moon Arc Works</strong> ("biz") geliştirir ve yayınlar. Her soru için: ${mail}.</p>
  <p>Oyunu indirerek ya da çocuğunun oynamasına izin vererek bu koşulları kabul edersin. Oyunu App Store'dan indirdiysen Apple'ın <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Standart Son Kullanıcı Lisans Sözleşmesi</a> de geçerlidir. Bu koşullar onu tamamlar. Oyunun hiçbir kişisel veri toplamadığını <a href="${p.privacy}">Gizlilik Politikası</a> anlatır.</p>

  <h2>Kullanım lisansı</h2>
  <p>Oyunu ailenin cihazlarında, kişisel ve ticari olmayan amaçla oynamanız için sana kişisel, devredilemez, münhasır olmayan bir lisans veririz. Oyunun kodu, karakterleri, çizimleri, müziği ve metinleri bize aittir. Kopyalama, değiştirme, tersine mühendislik yapma ya da yeniden satma (yasanın açıkça izin verdiği hâller dışında). Oyundaki açık kaynak bileşenler ve yazı tipleri kendi lisanslarına tabidir. Listesi oyunun Ayarlar › Lisanslar sayfasındadır.</p>

  <h2>İlk bölümler ve Tam Macera</h2>
  <ul>
    <li>İlk iki bölüm satın almadan oynanır. Reklam yoktur, abonelik yoktur.</li>
    <li><strong>Tam Macera</strong>, geri kalan bölümleri açan isteğe bağlı, tek seferlik bir satın almadır. Fiyatı satın almadan önce mağazada senin para biriminle gösterilir. Ödeme, satın almayı onayladığında Apple ya da Google hesabından alınır.</li>
    <li>Satın alma ve geri yükleme, yetişkinler için bir sorunun arkasındadır. Ayrıca Apple'ın "Satın Alma İzni İste" özelliğini ya da Google Family Link onaylarını açabilirsin.</li>
    <li>Satın alma Apple kimliğinde ya da Google hesabında kalır ve yeni bir cihazda geri yüklenebilir. iPhone ve iPad'de Apple Aile Paylaşımı ile ailendeki kişilerle paylaşılabilir.</li>
    <li>Satın almaları Apple ya da Google yapar. <strong>İade ve cayma talepleri</strong> onların kurallarına ve yasalara göre onlar üzerinden yürür: <a href="https://reportaproblem.apple.com/">Apple</a>, <a href="https://support.google.com/googleplay/answer/2479637?hl=tr">Google Play</a>. Bir sorun olursa bize yaz, yardım ederiz.</li>
  </ul>

  <h2>Güncellemeler ve kullanılabilirlik</h2>
  <p>Oyunu iyi çalışır tutmak için çalışırız, ama hatasız olacağını garanti edemeyiz. Güncellemelerle içerik ekleyebilir ya da değiştirebiliriz. Satın aldığın Tam Macera'nın içeriğini sonradan geri almayız. Oyun internetsiz çalışır. Yalnızca satın alma ve geri yükleme için mağaza bağlantısı gerekir.</p>

  <h2>Sorumluluk</h2>
  <p>Oyun, yasanın izin verdiği ölçüde "olduğu gibi" sunulur. Oyunun kullanımından doğan dolaylı zararlardan yasanın izin verdiği ölçüde sorumlu değiliz. Kastımız ya da ağır ihmalimizle verdiğimiz zararlar, hayata ya da sağlığa verilen zararlar ve yasanın sınırlanmasına izin vermediği diğer sorumluluklar bu sınırlamanın dışındadır. Ekran süresine ve çocuğunun oyun oynarken çevresinin güvenli olmasına dikkat et.</p>

  <h2>Tüketici hakların</h2>
  <p><strong>Bu koşullardaki hiçbir şey, tüketici olarak yasadan doğan haklarını ortadan kaldırmaz ya da sınırlamaz.</strong></p>

  <h2>Uygulanacak hukuk</h2>
  <p>Bu koşullara Türkiye Cumhuriyeti hukuku uygulanır. Tüketiciysen, yaşadığın ülkenin tüketiciyi koruyan ve sözleşmeyle vazgeçilemeyen kuralları da geçerliliğini korur ve kendi ülkendeki mahkemelere başvurabilirsin. Türkiye'de tüketici hakem heyetlerine ve tüketici mahkemelerine başvurabilirsin. Bir sorun yaşarsan önce bize yaz. Çoğu sorunu böyle hızla çözeriz.</p>

  <h2>Koşullardaki değişiklikler</h2>
  <p>Bu koşulları güncelleyebiliriz. Üstteki tarih son sürümü gösterir. Değişiklikten sonra oyunu kullanmaya devam edersen yeni sürümü kabul etmiş olursun.</p>

  <h2>İletişim</h2>
  <p>Moon Arc Works<br>${mail}</p>`,
};

/* ----- Support ----- */
const supportBody = {
  en: (p) => `
  <p class="kicker">${KICKER_ICON}${T.en.game}</p>
  <h1>Support</h1>
  <p class="lead">Need a hand? Write to us; we read every message and usually reply within a few days.</p>
  <div class="actions"><a class="btn btn-gold" href="mailto:${MAIL}?subject=Fluffytail">${MAIL}</a></div>
  <p class="muted">It helps to tell us your device (for example iPhone 13 or Galaxy Tab A8), its system version and what happened. Please don't send personal details we don't need. Children: ask a grown-up to write for you.</p>

  <h2>Questions from parents</h2>

  <details>
    <summary>How do I restore the Full Adventure?</summary>
    <div>
      <p>The game checks the store when it starts, so on a new device or after reinstalling, the Full Adventure usually comes back by itself. If it doesn't:</p>
      <ol>
        <li>Make sure the device is signed in with the same Apple ID or Google account that bought it, and is online.</li>
        <li>Open the game, tap the gear on the main menu (Settings), then the round arrow (Restore purchase).</li>
        <li>Answer the grown-up question.</li>
      </ol>
      <p>Still locked? Write to us with the store receipt date (no card details, please).</p>
    </div>
  </details>

  <details>
    <summary>Can the whole family use one purchase?</summary>
    <div>
      <p><strong>iPhone and iPad:</strong> yes. The Full Adventure supports Apple's Family Sharing, so family members in your Family Sharing group can restore it on their own devices with their own Apple ID, as long as purchase sharing is turned on.</p>
      <p><strong>Android:</strong> Google Play does not share in-app purchases through Family Library. The purchase works on every Android device signed in with the Google account that bought it.</p>
    </div>
  </details>

  <details>
    <summary>What does the Full Adventure include? Is there a subscription?</summary>
    <div>
      <p>The first two chapters can be played without buying. One single, one-time purchase unlocks the Full Adventure: chapters 3 to 16, with the Winter Land, the island, the city and the Moon. There is no subscription and nothing else to buy. The price is shown in the store in your currency, and payment is charged to your Apple or Google account.</p>
    </div>
  </details>

  <details>
    <summary>How do I stop my child buying by accident?</summary>
    <div>
      <p>Every purchase and restore first asks a grown-up question (a multiplication). You can also turn on Ask to Buy (Apple Family Sharing) or purchase approvals in Google Family Link, or require a password for purchases in the App Store or Google Play settings.</p>
    </div>
  </details>

  <details>
    <summary>How do I get a refund?</summary>
    <div>
      <p>Payments are made to Apple or Google, so refunds are handled by them: on iPhone and iPad at <a href="https://reportaproblem.apple.com/">reportaproblem.apple.com</a>, on Android from your order history in Google Play (<a href="https://support.google.com/googleplay/answer/2479637">Google's refund help</a>). We can't refund purchases ourselves, but we are happy to help if something went wrong.</p>
    </div>
  </details>

  <details>
    <summary>How do I delete the save and start over?</summary>
    <div>
      <p>On the main menu, tap the gear (Settings), then the bin (Delete save), and answer the grown-up question. Only the save of the child playing now is erased, and their game starts from the beginning. The other saves and the Full Adventure stay. Deleting the game from the device removes everything it saved.</p>
    </div>
  </details>

  <details>
    <summary>Can brothers and sisters each have their own game?</summary>
    <div>
      <p>Yes. There are three save slots, one for each child, shown as three faces. Tap the face at the top left of the main menu, then pick who is playing. Each child keeps their own progress and stars; the Full Adventure, settings and photos are shared by the family.</p>
    </div>
  </details>

  <details>
    <summary>Can we play with a game controller?</summary>
    <div>
      <p>Yes. Connect a game controller and play: the left stick runs, A jumps, X spins the tail, the right stick turns the camera and Start pauses. The on-screen buttons hide while the controller is in use and come back when you touch the screen. Some screens, like the grown-up question, still need a tap.</p>
    </div>
  </details>

  <details>
    <summary>Does it need the internet?</summary>
    <div>
      <p>No. The game plays fully offline, on a plane or in the car. Only buying or restoring the Full Adventure needs a connection to the App Store or Google Play.</p>
    </div>
  </details>

  <details>
    <summary>Which languages does it speak?</summary>
    <div>
      <p>39 languages. The game starts in your device's language; to change it, tap the gear (Settings) and then the globe.</p>
      <p class="langs">${langList}</p>
    </div>
  </details>

  <details>
    <summary>Which devices does it run on?</summary>
    <div>
      <ul>
        <li><strong>iPhone and iPad</strong> with iOS or iPadOS 17 or later.</li>
        <li><strong>Android</strong> phones and tablets with Android 10 or later and a 64-bit processor.</li>
      </ul>
      <p>It is a 3D game, so newer devices run it more smoothly. It is played in landscape.</p>
    </div>
  </details>

  <details>
    <summary>Are there ads? Does the game collect data?</summary>
    <div>
      <p>No ads, no tracking, no accounts and no chat, and the game collects no personal data. Saves stay on the device. Read the full <a href="${p.privacy}">privacy policy</a>.</p>
    </div>
  </details>

  <details>
    <summary>My child is stuck. What now?</summary>
    <div>
      <p>If a puzzle takes too long, a little bluebird flies over to show the way, and an arrow on screen always points to the next goal. Running out of hearts is fine too: the game carries on from the last checkpoint.</p>
    </div>
  </details>

  <div class="links">
    <a class="btn btn-ghost" href="${p.game}">About the game</a>
    <a class="btn btn-ghost" href="${p.privacy}">Privacy policy</a>
  </div>`,
  tr: (p) => `
  <p class="kicker">${KICKER_ICON}<span lang="en">Fluffytail</span>: Sincap Macerası</p>
  <h1>Destek</h1>
  <p class="lead">Yardım mı lazım? Bize yaz; her mesajı okuyoruz ve genellikle birkaç gün içinde cevap veriyoruz.</p>
  <div class="actions"><a class="btn btn-gold" href="mailto:${MAIL}?subject=Fluffytail">${MAIL}</a></div>
  <p class="muted">Cihazını (örneğin iPhone 13 ya da Galaxy Tab A8), sistem sürümünü ve ne olduğunu yazarsan işimiz kolaylaşır. Lütfen gerekmeyen kişisel bilgileri gönderme. Çocuklar: bize senin yerine bir büyüğün yazsın.</p>

  <h2>Ebeveynlerden gelen sorular</h2>

  <details>
    <summary>Tam Macera'yı nasıl geri yüklerim?</summary>
    <div>
      <p>Oyun açılırken mağazaya bakar; yeni bir cihazda ya da yeniden yükledikten sonra Tam Macera genellikle kendiliğinden geri gelir. Gelmezse:</p>
      <ol>
        <li>Cihazda satın almayı yapan Apple kimliği ya da Google hesabıyla oturum açık olsun ve internete bağlı olsun.</li>
        <li>Oyunu aç, ana menüde dişliye (Ayarlar), sonra yuvarlak oka (Satın alımı geri yükle) dokun.</li>
        <li>Ebeveyn sorusunu cevapla.</li>
      </ol>
      <p>Hâlâ kilitli mi? Mağaza makbuzunun tarihiyle bize yaz (lütfen kart bilgisi gönderme).</p>
    </div>
  </details>

  <details>
    <summary>Bütün aile tek satın almayı kullanabilir mi?</summary>
    <div>
      <p><strong>iPhone ve iPad:</strong> evet. Tam Macera Apple'ın Aile Paylaşımı'nı destekler; satın alma paylaşımı açıksa Aile Paylaşımı grubundaki aile üyeleri kendi Apple kimlikleriyle kendi cihazlarında geri yükleyebilir.</p>
      <p><strong>Android:</strong> Google Play uygulama içi satın almaları Aile Kitaplığı ile paylaşmaz. Satın alma, onu yapan Google hesabıyla oturum açılmış her Android cihazda çalışır.</p>
    </div>
  </details>

  <details>
    <summary>Tam Macera'da neler var? Abonelik var mı?</summary>
    <div>
      <p>İlk iki bölüm satın almadan oynanır. Tek seferlik tek bir satın alma Tam Macera'yı açar: Kış Diyarı, ada, şehir ve Ay'la birlikte 3-16. bölümler. Abonelik yok, başka satın alınacak bir şey yok. Fiyat mağazada kendi para biriminle görünür; ödeme Apple ya da Google hesabından alınır.</p>
    </div>
  </details>

  <details>
    <summary>Çocuğumun yanlışlıkla satın almasını nasıl önlerim?</summary>
    <div>
      <p>Her satın alma ve geri yüklemeden önce bir ebeveyn sorusu (çarpma işlemi) çıkar. Ayrıca Apple Aile Paylaşımı'nda Satın Alma İzni'ni ya da Google Family Link'te satın alma onayını açabilir, App Store veya Google Play ayarlarında satın almalar için şifre isteyebilirsin.</p>
    </div>
  </details>

  <details>
    <summary>Nasıl para iadesi alırım?</summary>
    <div>
      <p>Ödeme Apple'a ya da Google'a yapıldığı için iadeyi onlar yapar: iPhone ve iPad'de <a href="https://reportaproblem.apple.com/">reportaproblem.apple.com</a> adresinden, Android'de Google Play'deki sipariş geçmişinden (<a href="https://support.google.com/googleplay/answer/2479637?hl=tr">Google'ın iade yardımı</a>). İadeyi biz yapamıyoruz ama bir sorun olduysa yardım etmekten memnun oluruz.</p>
    </div>
  </details>

  <details>
    <summary>Kaydı nasıl silip baştan başlarım?</summary>
    <div>
      <p>Ana menüde dişliye (Ayarlar), sonra çöp kutusuna (Kaydı sil) dokun ve ebeveyn sorusunu cevapla. Yalnızca o an oynayan çocuğun kaydı silinir ve onun oyunu en baştan başlar. Öbür kayıtlar ve Tam Macera kalır. Oyunu cihazdan silmek, kaydettiği her şeyi kaldırır.</p>
    </div>
  </details>

  <details>
    <summary>Kardeşlerin her biri kendi oyununu oynayabilir mi?</summary>
    <div>
      <p>Evet. Her çocuk için bir tane olmak üzere üç kayıt var; üç yüz olarak görünür. Ana menünün sol üstündeki yüze dokun, sonra kimin oynadığını seç. Her çocuğun ilerlemesi ve yıldızları kendine ait; Tam Macera, ayarlar ve fotoğraflar ailece ortak.</p>
    </div>
  </details>

  <details>
    <summary>Oyun koluyla oynanır mı?</summary>
    <div>
      <p>Evet. Oyun kolunu bağlayıp oyna: sol çubukla koşarsın, A zıplar, X kuyruğu çevirir, sağ çubuk kamerayı döndürür, Start duraklatır. Kol kullanılırken ekrandaki düğmeler gizlenir, ekrana dokununca geri gelir. Ebeveyn sorusu gibi bazı ekranlar yine dokunarak geçilir.</p>
    </div>
  </details>

  <details>
    <summary>İnternet gerekiyor mu?</summary>
    <div>
      <p>Hayır. Oyun uçakta ya da arabada, tamamen internetsiz oynanır. Yalnızca Tam Macera'yı satın almak ya da geri yüklemek için App Store veya Google Play bağlantısı gerekir.</p>
    </div>
  </details>

  <details>
    <summary>Hangi dilleri konuşuyor?</summary>
    <div>
      <p>39 dil. Oyun cihazının diliyle açılır; değiştirmek için dişliye (Ayarlar), sonra dünyaya dokun.</p>
      <p class="langs">${langList}</p>
    </div>
  </details>

  <details>
    <summary>Hangi cihazlarda çalışır?</summary>
    <div>
      <ul>
        <li>iOS ya da iPadOS 17 veya sonrası yüklü <strong>iPhone ve iPad</strong>.</li>
        <li>Android 10 veya sonrası yüklü, 64 bit işlemcili <strong>Android</strong> telefon ve tabletler.</li>
      </ul>
      <p>3D bir oyun olduğu için yeni cihazlarda daha akıcı çalışır. Yatay oynanır.</p>
    </div>
  </details>

  <details>
    <summary>Reklam var mı? Oyun veri topluyor mu?</summary>
    <div>
      <p>Reklam, takip, hesap ve sohbet yok; oyun hiçbir kişisel veri toplamaz. Kayıtlar cihazda kalır. <a href="${p.privacy}">Gizlilik politikasının</a> tamamını oku.</p>
    </div>
  </details>

  <details>
    <summary>Çocuğum bir yerde takıldı. Ne yapmalı?</summary>
    <div>
      <p>Bir bulmaca uzun sürerse küçük mavi bir kuş uçup gelir ve yolu gösterir; ekrandaki işaret de hep bir sonraki hedefi gösterir. Canların bitmesi de dert değil: oyun son kontrol noktasından devam eder.</p>
    </div>
  </details>

  <div class="links">
    <a class="btn btn-ghost" href="${p.game}">Oyun hakkında</a>
    <a class="btn btn-ghost" href="${p.privacy}">Gizlilik politikası</a>
  </div>`,
};

/* ---------------------------------------------------------------- pages ---------------------------------------------------------------- */

const PAGES = { game: '/fluffytail/', privacy: '/fluffytail/privacy/', terms: '/fluffytail/terms/', support: '/fluffytail/support/' };
const BODIES = { privacy: privacyBody, terms: termsBody, support: supportBody };
for (const [code, m] of Object.entries(more)) {
  T[code] = { ...m.t, base: `/${code.toLowerCase()}` };
  UPDATED[code] = m.updated;
  for (const key of Object.keys(BODIES)) BODIES[key][code] = m[key];
}
// What a translated page needs besides its links: the e-mail link, the heading icon, the date and the language list.
const helpers = (lang) => ({ mail, MAIL, icon: KICKER_ICON, iso: UPDATED.iso, updated: UPDATED[lang], langList });
// The game page is the Astro site: English at /fluffytail/, the others at /fluffytail/<code>/ (lowercase).
const urlFor = (lang, key) => (key === 'game' ? (lang === 'en' ? '/fluffytail/' : `/fluffytail/${lang.toLowerCase()}/`) : T[lang].base + PAGES[key]);
const NAME = Object.fromEntries(LANGS);
const ICON = '/fluffytail/gen/icon';

function jsonLd(lang, key) {
  const t = T[lang], url = SITE + urlFor(lang, key);
  return { '@context': 'https://schema.org', '@type': 'WebPage', name: t.pages[key].title, url, inLanguage: lang,
    ...(key === 'privacy' || key === 'terms' ? { dateModified: UPDATED.iso } : {}),
    about: { '@id': SITE + '/fluffytail/#game' }, publisher: { '@id': SITE + '/#org' } };
}

function page(lang, key) {
  const t = T[lang], meta = t.pages[key];
  const links = Object.fromEntries(Object.keys(PAGES).map((k) => [k, urlFor(lang, k)]));
  const nav = Object.keys(PAGES).map((k) => `<a href="${links[k]}"${k === key ? ' aria-current="page"' : ''}>${t.nav[k]}</a>`).join('');
  // The language menu shared by the studio's sites; English shows the UK flag, as in the game.
  const menu = langMenu({
    current: lang,
    label: t.language,
    flag: (country) => `/assets/flags/${country}.svg`,
    flags: { en: 'GB' },
    langs: SITE_LANGS.map((code) => ({ code, name: NAME[code], href: urlFor(code, key) })),
  });
  return `<!doctype html>
<html lang="${lang}"${RTL.has(lang) ? ' dir="rtl"' : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${meta.title}</title>
<meta name="description" content="${meta.desc.replace(/"/g, '&quot;')}">
<meta name="theme-color" content="#070B1C">
<meta name="color-scheme" content="dark">
<link rel="icon" href="${ICON}/favicon-32.png" sizes="32x32" type="image/png">
<link rel="icon" href="${ICON}/favicon-192.png" sizes="192x192" type="image/png">
<link rel="apple-touch-icon" href="${ICON}/apple-touch-icon.png">
<link rel="canonical" href="${SITE}${urlFor(lang, key)}">
${SITE_LANGS.map((code) => `<link rel="alternate" hreflang="${code}" href="${SITE}${urlFor(code, key)}">\n`).join('')}<link rel="alternate" hreflang="x-default" href="${SITE}${urlFor('en', key)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${SITE}${urlFor(lang, key)}">
<meta property="og:title" content="${meta.title.split(' | ')[0]}">
<meta property="og:description" content="${meta.desc.replace(/"/g, '&quot;')}">
<meta property="og:locale" content="${t.locale}">
<meta property="og:site_name" content="Moon Arc Works">
<meta property="og:image" content="${SITE}/fluffytail/gen/og/${lang.toLowerCase()}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(jsonLd(lang, key))}</script>
<link rel="stylesheet" href="/assets/lang-menu.css">
<script src="/assets/lang-menu.js" defer></script>
<style>${CSS}</style>
</head>
<body>
<a class="skip" href="#main">${t.skip}</a>
<header>
  <div class="wrap">
    <a class="brand" href="${t.base}/" aria-label="${t.home}">${MARK_SVG}Moon Arc Works</a>
    <nav aria-label="${t.game}">${nav}${menu}</nav>
  </div>
</header>
<main id="main" class="wrap doc">
${BODIES[key][lang](links, helpers(lang))}
</main>
<footer>
  <div class="wrap">
    <span>© 2026 Moon Arc Works</span>
    <nav aria-label="${t.foot.label}"><a href="${t.base}/">${t.foot.studio}</a><a href="${links.game}">${t.game}</a><a href="${links.privacy}">${t.nav.privacy}</a><a href="${links.terms}">${t.nav.terms}</a><a href="${links.support}">${t.nav.support}</a><a href="mailto:${MAIL}">${t.foot.contact}</a></nav>
  </div>
</footer>
</body>
</html>
`;
}

// The old Turkish game address (/tr/fluffytail/) now lives at /fluffytail/tr/: a tiny page that sends visitors on.
const redirect = (to) => `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>Fluffytail: Sincap Macerası</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="${SITE}${to}">
<meta http-equiv="refresh" content="0; url=${to}">
</head>
<body>
<p><a href="${to}">Fluffytail: Sincap Macerası</a></p>
</body>
</html>
`;

// Writes the legal pages (3 in each of the 34 languages) and the redirect, and returns the legal pages' sitemap
// entries as [url, {en, tr, de, …}] pairs.
export function writeFluffytail() {
  const entries = [];
  for (const key of ['privacy', 'terms', 'support']) {
    const alt = Object.fromEntries(SITE_LANGS.map((code) => [code, SITE + urlFor(code, key)]));
    for (const lang of SITE_LANGS) {
      const file = path.join('.', urlFor(lang, key), 'index.html');
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, page(lang, key));
      entries.push([alt[lang], alt]);
    }
  }
  fs.mkdirSync('tr/fluffytail', { recursive: true });
  fs.writeFileSync('tr/fluffytail/index.html', redirect(urlFor('tr', 'game')));
  return entries;
}
