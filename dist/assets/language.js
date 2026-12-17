const preferenceKey = 'talas-language';
const languageLinks = new Map();

function saveLanguage(language) {
  try {
    localStorage.setItem(preferenceKey, language);
  } catch {
    // Language links also work when storage is disabled.
  }
}

function preferredLanguage() {
  try {
    const saved = localStorage.getItem(preferenceKey);
    if (languageLinks.has(saved)) return saved;
  } catch {
    // Use the browser setting if no site preference can be read.
  }

  const [language, script] = navigator.language.toLowerCase().split('-');
  if (language === 'sr') return script === 'latn' ? 'sr-latn' : 'sr-cyrl';
  return language;
}

for (const link of document.querySelectorAll('.language-options a[lang]')) {
  const language = link.lang.toLowerCase();
  languageLinks.set(language, link.href);
  link.addEventListener('click', () => saveLanguage(language));
}

// Translated URLs are explicit choices. Only the English entry page auto-selects.
if (document.documentElement.lang === 'en') {
  const query = new URLSearchParams(location.search);
  if (query.get('lang') === 'en') {
    saveLanguage('en');
  } else {
    const language = preferredLanguage();
    if (language !== 'en' && languageLinks.has(language)) {
      const destination = new URL(languageLinks.get(language));
      destination.search = location.search;
      destination.hash = location.hash;
      location.replace(destination.href);
    }
  }
}
