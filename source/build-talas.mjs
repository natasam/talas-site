import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { translations } from './talas-copy.mjs';

const rawTemplate = await readFile(new URL('talas.html', import.meta.url), 'utf8');
const output = new URL('../dist/', import.meta.url);
const talasHome = 'https://talas-balkanmusic.eu/';
const ingredHome = 'https://ingred-app.com/';
const driveserHome = 'https://driveser.eu/';
const whispaHome = 'https://whispa-app.com/';
// Buy Me a Coffee page. Leave empty to hide the support section and footer link.
// Hidden until Buy Me a Coffee payouts are connected; then set it back to 'https://buymeacoffee.com/nmisic'.
const coffeeUrl = '';
const template = coffeeUrl ? rawTemplate : rawTemplate.replace(/[ \t]*<!--coffee-->[\s\S]*?<!--\/coffee-->\n?/g, '');
const flagCodes = ['rs', 'hr', 'ba', 'me', 'mk', 'si'];
// Stations Talas lists per country, in flagCodes order (app 1.0.5; counted 18 Dec 2026 with the app's
// own query and curation, minus its hidden stations). Count again and update when the app's list changes.
const stationCounts = [366, 266, 164, 50, 52, 126];
const totalStations = stationCounts.reduce((sum, count) => sum + count, 0);
const route = code => code === 'en' ? '' : `${code.toLowerCase()}/`;
const localeUrl = code => new URL(route(code), talasHome).href;
const locales = Object.keys(translations);
// Montenegrin (cnr) has no two-letter language code for Google hreflang.
const searchLocales = locales.filter(code => code !== 'cnr');
const escape = text => String(text).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

for (const [locale, copy] of Object.entries(translations)) {
  const isEnglish = locale === 'en';
  const assets = isEnglish ? 'assets/' : '../assets/';
  const localePath = code => `${isEnglish ? './' : '../'}${route(code)}`;

  if (copy.countryNames.length !== flagCodes.length) {
    throw new Error(`Talas requires one country name per flag in ${locale}`);
  }

  const alternateLinks = searchLocales.includes(locale) ? searchLocales
    .map(code => `<link rel="alternate" hreflang="${code}" href="${localeUrl(code)}">`)
    .concat(`<link rel="alternate" hreflang="x-default" href="${talasHome}">`) : [];
  // WebSite on the English home page; the app itself on every home page, in that page's language.
  const appData = {
    '@type': 'MobileApplication',
    '@id': `${talasHome}#app`,
    name: 'Talas – Balkan Radio',
    alternateName: 'Talas Balkan Radio',
    url: localeUrl(locale),
    description: copy.description,
    inLanguage: locale,
    applicationCategory: 'MusicApplication',
    operatingSystem: 'Android, iOS',
    installUrl: 'https://play.google.com/store/apps/details?id=com.natashamisic.talas',
    sameAs: [
      'https://play.google.com/store/apps/details?id=com.natashamisic.talas',
      'https://apps.apple.com/app/id6843320874',
    ],
    image: new URL('assets/talas-share.jpg', talasHome).href,
    author: { '@type': 'Person', name: 'Natasa Misic' },
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
  };
  const graph = isEnglish
    ? [{ '@type': 'WebSite', '@id': `${talasHome}#website`, name: 'Talas Balkan Radio', url: talasHome }, appData]
    : [appData];
  const siteData = `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`;
  const languageLinks = Object.entries(translations).map(([code, language]) => {
    const current = code === locale ? ' aria-current="page"' : '';
    const url = `${localePath(code)}${code === 'en' ? '?lang=en' : ''}`;
    return `<li><a href="${url}" lang="${code}"${current}>${escape(language.languageName)}</a></li>`;
  }).join('\n          ');
  // Flags are distributed for local embedding by https://flagcdn.com/.
  const countries = flagCodes.map((code, index) =>
    `<li><img src="${assets}flags/${code}.png" alt="" width="40" height="26"><span>${escape(copy.countryNames[index])}</span><b class="station-count">${stationCounts[index]}</b></li>`
  ).join('\n          ');

  const values = {
    ...copy, locale, ingredHome, driveserHome, whispaHome, coffeeUrl, assets,
    canonical: localeUrl(locale),
    shareImage: new URL('assets/talas-share.jpg', talasHome).href,
  };
  const searchMarkup = [...alternateLinks, siteData].filter(Boolean).map(tag => `  ${tag}\n`).join('');
  const stationTotal = new Intl.NumberFormat(isEnglish ? 'en' : 'de').format(totalStations);
  // Guide pages (build-guides.mjs), linked from the home pages in their own language.
  const guideLinks = {
    en: '<a href="guides/balkan-radio-android-auto-carplay/">Balkan radio in the car</a>\n      <a href="de/balkan-radio-in-deutschland/" lang="de">Balkan-Radio in Deutschland</a>\n      ',
    'sr-Latn': '<a href="radio-uzivo-u-inostranstvu/">Radio u inostranstvu</a>\n      ',
  }[locale] ?? '';
  const markup = { searchMarkup, languageLinks, countries, stationTotal, guideLinks };
  const html = template.replace(/{{(\w+)}}/g, (_, key) => {
    if (Object.hasOwn(markup, key)) return markup[key];
    if (typeof values[key] !== 'string') throw new Error(`Missing ${locale} copy for ${key}`);
    return escape(values[key]);
  });

  const directory = new URL(route(locale), output);
  await mkdir(directory, { recursive: true });
  await writeFile(new URL('index.html', directory), html);
}

const lastmod = new Date().toISOString().slice(0, 10);
const sitemapEntries = locales.map(locale => `  <url><loc>${localeUrl(locale)}</loc><lastmod>${lastmod}</lastmod></url>`);
await writeFile(new URL('sitemap.xml', output), [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...sitemapEntries,
  '</urlset>',
  '',
].join('\n'));
await writeFile(new URL('robots.txt', output), `User-agent: *\nDisallow:\n\nSitemap: ${talasHome}sitemap.xml\n`);
