/**
 * Internationalization (TR / EN) Module
 */

const STORAGE_KEY = 'mesflit_lang';

export const DICTIONARY = {
  tr: {
    skipToContent: 'İçeriğe geç',
    navAbout: 'Hakkımda',
    navProjects: 'Projeler',
    navContact: 'İletişim',
    themeToggle: 'Temayı değiştir',
    langToggle: 'Switch to English',
    projectsHeading: 'Projeler',
    statProjects: 'proje',
    statLive: 'canlı site',
    statStars: 'yıldız',
    statSince: "'den beri",
    filterAll: 'Tümü',
    filterLive: 'Canlı Siteler',
    filterLinux: 'Linux',
    filterAndroid: 'Android & Oyun',
    filterWeb: 'Web',
    searchPlaceholder: 'Proje veya dil ara…',
    searchAria: 'Projelerde ara',
    featuredBadge: 'Öne Çıkan',
    liveSiteBtn: 'Site',
    sourceCodeBtn: 'GitHub',
    emptySearch: 'Aramanızla eşleşen proje bulunamadı.',
    syncIdle: 'GitHub ile senkronize',
    syncLive: 'GitHub verisi güncel',
    syncOffline: 'Yerel katalog',
    footerNote: 'Saf HTML, CSS ve modüler JS ile oluşturuldu.',
    openLiveTitle: 'Canlı siteyi aç',
    openRepoTitle: 'GitHub deposunu aç',
  },
  en: {
    skipToContent: 'Skip to content',
    navAbout: 'About',
    navProjects: 'Projects',
    navContact: 'Contact',
    themeToggle: 'Toggle theme',
    langToggle: 'Türkçeye geç',
    projectsHeading: 'Projects',
    statProjects: 'projects',
    statLive: 'live sites',
    statStars: 'stars',
    statSince: 'since',
    filterAll: 'All',
    filterLive: 'Live Sites',
    filterLinux: 'Linux',
    filterAndroid: 'Android & Games',
    filterWeb: 'Web',
    searchPlaceholder: 'Filter projects or tech…',
    searchAria: 'Search projects',
    featuredBadge: 'Featured',
    liveSiteBtn: 'Live',
    sourceCodeBtn: 'GitHub',
    emptySearch: 'No projects match your filter.',
    syncIdle: 'Synced with GitHub',
    syncLive: 'Live GitHub data',
    syncOffline: 'Static catalog',
    footerNote: 'Built with vanilla HTML, CSS & modular JS.',
    openLiveTitle: 'Open live website',
    openRepoTitle: 'Open GitHub repository',
  },
};

export function getInitialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'tr' || saved === 'en') return saved;
  } catch {
    // Ignore storage access restrictions
  }
  const browserLang = (navigator.language || 'en').toLowerCase();
  return browserLang.startsWith('tr') ? 'tr' : 'en';
}

export function saveLang(lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Ignore storage access restrictions
  }
}

export function t(lang, key) {
  return DICTIONARY[lang]?.[key] ?? DICTIONARY.en[key] ?? key;
}

export function pickText(value, lang) {
  if (typeof value === 'string') return value;
  return value?.[lang] ?? value?.en ?? value?.tr ?? '';
}
