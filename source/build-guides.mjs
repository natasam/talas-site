// Guide pages: one question per page, written to be found by search engines and quoted by AI assistants.
// Run after build-talas.mjs (it appends the guide URLs to dist/sitemap.xml).
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const output = new URL('../dist/', import.meta.url);
const home = 'https://talas-balkanmusic.eu/';
const ios = 'https://apps.apple.com/app/apple-store/id6843320874?pt=126501565&ct=talas-guides&mt=8';
const android = 'https://play.google.com/store/apps/details?id=com.natashamisic.talas&referrer=utm_source%3Dtalas-guides';
// Keep in step with stationCounts in build-talas.mjs.
const stations = { total: '1,024', totalEu: '1.024', rs: 366, hr: 266, ba: 164, si: 126, mk: 52, me: 50 };

const escape = text => String(text).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

const guides = [
  {
    path: 'guides/balkan-radio-android-auto-carplay/', lang: 'en', homeHref: '../../', assets: '../../assets/',
    title: 'How to listen to Balkan radio in the car (Android Auto and CarPlay)',
    description: 'Play radio stations from Serbia, Croatia, Bosnia and Herzegovina, Montenegro, North Macedonia and Slovenia on your car screen with Android Auto or Apple CarPlay.',
    intro: `The short answer: install a radio app that supports your car's system on your phone, connect the phone, and the app appears among the car's media apps. Talas is a free app made for this: ${stations.total} stations from six Balkan countries, with big, simple controls on the car screen.`,
    sections: [
      ['Android Auto, step by step', [
        'Install Talas from Google Play on your Android phone.',
        'Connect the phone to the car, by cable or wirelessly, and start Android Auto.',
        'Open the media apps on the car screen and choose Talas.',
        'Pick Favorites, Countries, Genres or Recent, then tap a station. Next and previous move through the list you picked from.',
      ]],
      ['Apple CarPlay, step by step', [
        'Install Talas from the App Store on your iPhone.',
        'Connect the iPhone to the car and open CarPlay.',
        'Open Talas on the car screen and choose a country or one of your favorites.',
        'The heart button on the Now Playing screen saves the station to your favorites.',
      ]],
    ],
    faq: [
      ['Which countries does Talas cover?', `Serbia (${stations.rs} stations), Croatia (${stations.hr}), Bosnia and Herzegovina (${stations.ba}), Slovenia (${stations.si}), North Macedonia (${stations.mk}) and Montenegro (${stations.me}). The numbers were counted in December 2026 and change as stations go on and off air.`],
      ['Does it work abroad?', 'Yes. The stations are internet streams, so they play anywhere you have mobile data or Wi-Fi, for example in Germany, Austria or Switzerland.'],
      ['How much mobile data does radio use?', 'A typical 128 kbps stream uses about 58 MB per hour. An hour of driving a day is roughly 1.7 GB a month.'],
      ['Is Talas free?', 'Yes. There is no account and no subscription. On Android phones one small ad sits under the player; the car screen shows no ads.'],
      ['Can I say the station name?', 'On Android Auto you can ask the assistant, for example "play Naxi Radio on Talas".'],
    ],
    cta: 'Get Talas', iosLabel: 'For iPhone', androidLabel: 'For Android', back: 'Talas home', faqTitle: 'Questions and answers',
  },
  {
    path: 'de/balkan-radio-in-deutschland/', lang: 'de', homeHref: '../../', assets: '../../assets/',
    title: 'Balkan-Radio in Deutschland hören: so geht es am Handy und im Auto',
    description: 'Radiosender aus Serbien, Kroatien, Bosnien und Herzegowina, Montenegro, Nordmazedonien und Slowenien in Deutschland, Österreich und der Schweiz hören. Kostenlos per App.',
    intro: `Kurz gesagt: Die Sender vom Balkan senden auch als Internet-Stream. Mit einer Radio-App hörst du sie überall, wo du mobiles Internet oder WLAN hast. Talas ist eine kostenlose App genau dafür: ${stations.totalEu} Sender aus sechs Ländern, am Handy, mit Android Auto und mit Apple CarPlay.`,
    sections: [
      ['So geht es', [
        'Talas aus Google Play oder dem App Store installieren. Ein Konto brauchst du nicht.',
        'Ein Land wählen oder nach Genre stöbern: Narodna, Pop, Ex-YU-Rock, Zabavna, Sevdah oder Dance.',
        'Sender antippen, und er läuft. Mit dem Herz speicherst du ihn als Favorit.',
        'Im Auto das Handy verbinden: Talas erscheint bei den Medien-Apps von Android Auto und CarPlay.',
      ]],
    ],
    faq: [
      ['Welche Länder sind dabei?', `Serbien (${stations.rs} Sender), Kroatien (${stations.hr}), Bosnien und Herzegowina (${stations.ba}), Slowenien (${stations.si}), Nordmazedonien (${stations.mk}) und Montenegro (${stations.me}). Stand Dezember 2026; die Zahlen ändern sich, wenn Sender starten oder aufhören.`],
      ['Kostet das etwas?', 'Nein. Talas ist kostenlos, ohne Konto und ohne Abo. Auf Android-Handys steht eine kleine Anzeige unter dem Player.'],
      ['Wie viel Datenvolumen braucht Internetradio?', 'Ein üblicher Stream mit 128 kbit/s braucht etwa 58 MB pro Stunde. Eine Stunde am Tag sind rund 1,7 GB im Monat.'],
      ['In welcher Sprache ist die App?', 'Serbisch (kyrillisch und lateinisch), Kroatisch, Bosnisch, Montenegrinisch, Mazedonisch, Slowenisch und Englisch. Talas folgt der Sprache deines Handys.'],
      ['Mein Sender fehlt oder läuft nicht. Was tun?', 'Schreib an greencodeinnovations@gmail.com. Sender mit funktionierendem offiziellem Stream werden ergänzt.'],
    ],
    cta: 'Talas holen', iosLabel: 'Für iPhone', androidLabel: 'Für Android', back: 'Talas Startseite', faqTitle: 'Fragen und Antworten',
  },
  {
    path: 'sr-latn/radio-uzivo-u-inostranstvu/', lang: 'sr-Latn', homeHref: '../', assets: '../../assets/',
    title: 'Kako slušati radio iz Srbije, Hrvatske i Bosne u inostranstvu',
    description: 'Radio uživo iz Srbije, Hrvatske, Bosne i Hercegovine, Crne Gore, Severne Makedonije i Slovenije, gde god da živite. Besplatno, na telefonu i u kolima.',
    intro: `Ukratko: stanice sa Balkana emituju i preko interneta, pa ih možete slušati svuda gde imate mobilni internet ili Wi-Fi. Talas je besplatna aplikacija baš za to: ${stations.totalEu} stanice iz šest zemalja, na telefonu, uz Android Auto i Apple CarPlay.`,
    sections: [
      ['Korak po korak', [
        'Instalirajte Talas sa Google Play-a ili iz App Store-a. Nalog nije potreban.',
        'Izaberite zemlju ili žanr: narodna, pop, ex-YU rok, zabavna, sevdah ili dens.',
        'Dodirnite stanicu i ona svira. Srcem je čuvate među omiljenim.',
        'U kolima povežite telefon: Talas se pojavljuje među aplikacijama za muziku u Android Auto i CarPlay-u.',
      ]],
    ],
    faq: [
      ['Koje zemlje su tu?', `Srbija (${stations.rs} stanica), Hrvatska (${stations.hr}), Bosna i Hercegovina (${stations.ba}), Slovenija (${stations.si}), Severna Makedonija (${stations.mk}) i Crna Gora (${stations.me}). Stanje iz decembra 2026; brojevi se menjaju kako stanice počinju i prestaju da emituju.`],
      ['Da li radi u Nemačkoj, Austriji i Švajcarskoj?', 'Da. Stanice su internet prenosi, pa rade svuda gde imate internet.'],
      ['Koliko interneta troši radio?', 'Uobičajen prenos od 128 kbit/s troši oko 58 MB na sat. Sat vremena dnevno je oko 1,7 GB mesečno.'],
      ['Da li je besplatno?', 'Da. Nema naloga ni pretplate. Na Android telefonima je jedna mala reklama ispod plejera.'],
      ['Moje stanice nema ili ne radi. Šta da radim?', 'Pišite na greencodeinnovations@gmail.com. Stanice sa ispravnim zvaničnim prenosom dodajemo.'],
    ],
    cta: 'Preuzmite Talas', iosLabel: 'Za iPhone', androidLabel: 'Za Android', back: 'Talas početna', faqTitle: 'Pitanja i odgovori',
  },
];

for (const guide of guides) {
  const url = new URL(guide.path, home).href;
  const schema = [{
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: guide.faq.map(([question, answer]) => ({
      '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  }, {
    '@context': 'https://schema.org', '@type': 'MobileApplication', name: 'Talas – Balkan Radio',
    operatingSystem: 'Android, iOS', applicationCategory: 'MusicApplication', url: home,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
  }];
  const stores = `<div class="stores">
        <a class="store store-ios" href="${escape(ios)}"><small>${guide.iosLabel}</small>App Store</a>
        <a class="store store-android" href="${escape(android)}"><small>${guide.androidLabel}</small>Google Play</a>
      </div>`;
  const html = `<!doctype html>
<html lang="${guide.lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escape(guide.description)}">
  <meta name="theme-color" content="#ffffff">
  <title>${escape(guide.title)} | Talas</title>
  <link rel="canonical" href="${url}">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="Talas Balkan Radio">
  <meta property="og:title" content="${escape(guide.title)}">
  <meta property="og:description" content="${escape(guide.description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${home}assets/talas-share.jpg">
  <link rel="icon" href="${guide.assets}talas-icon.png" type="image/png" sizes="160x160">
  <link rel="stylesheet" href="${guide.assets}site.css">
  <script type="application/ld+json">${JSON.stringify(schema)}</script>
</head>
<body class="talas">
  <header class="top wrap">
    <a class="brand" href="${guide.homeHref}">
      <img src="${guide.assets}talas-icon.png" width="64" height="64" alt="">
      <span><strong>Talas</strong><small>Balkan Radio</small></span>
    </a>
  </header>
  <main id="main" class="wrap guide">
    <h1>${escape(guide.title)}</h1>
    <p class="guide-intro">${escape(guide.intro)}</p>
    ${stores}
${guide.sections.map(([heading, steps]) => `    <h2>${escape(heading)}</h2>
    <ol>
${steps.map(step => `      <li>${escape(step)}</li>`).join('\n')}
    </ol>`).join('\n')}
    <h2>${escape(guide.faqTitle)}</h2>
${guide.faq.map(([question, answer]) => `    <h3>${escape(question)}</h3>
    <p>${escape(answer)}</p>`).join('\n')}
    <h2>${escape(guide.cta)}</h2>
    ${stores}
  </main>
  <footer class="footer wrap">
    <span>Talas Balkan Radio</span>
    <nav><a href="${guide.homeHref}">${escape(guide.back)}</a><a href="mailto:greencodeinnovations@gmail.com">greencodeinnovations@gmail.com</a></nav>
  </footer>
</body>
</html>
`;
  const directory = new URL(guide.path, output);
  await mkdir(directory, { recursive: true });
  await writeFile(new URL('index.html', directory), html);
}

const sitemapUrl = new URL('sitemap.xml', output);
const sitemap = await readFile(sitemapUrl, 'utf8');
const extra = guides.map(guide => `  <url><loc>${new URL(guide.path, home).href}</loc></url>`)
  .filter(line => !sitemap.includes(line));
await writeFile(sitemapUrl, sitemap.replace('</urlset>', `${extra.join('\n')}${extra.length ? '\n' : ''}</urlset>`));
console.log(`Built ${guides.length} guide pages`);
