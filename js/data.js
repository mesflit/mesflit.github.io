/**
 * Portfolio Data Configuration
 * --------------------------------------------------------------------------
 * Edit this file to update your bio, social links, focus areas, or projects.
 * Live GitHub stats (stars, newly created public repos) merge automatically.
 */

export const GITHUB_USER = 'mesflit';

export const PROFILE = {
  name: 'mesflit',
  handle: '@mesflit',
  avatar: 'https://avatars.githubusercontent.com/u/84642884?v=4',
  sinceYear: 2021,
  role: {
    tr: 'Linux, Sistem & Açık Kaynak Geliştirici',
    en: 'Linux, Systems & Open-Source Developer',
  },
  bio: {
    tr: 'Merhaba, ben mesflit. Kişiselleştirilebilir Linux sistemleri ve özel çekirdekler, Android oyun portları / tersine mühendislik projeleri ve GitHub Pages üzerinde çalışan hafif, sunucusuz web araçları geliştiriyorum.',
    en: "Hi, I'm mesflit. I build customizable Linux systems and tuned kernels, native Android game ports and emulators, and lightweight serverless web tools hosted on GitHub Pages.",
  },
  links: [
    {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com/mesflit',
      primary: true,
    },
    {
      id: 'youtube',
      label: 'YouTube',
      url: 'https://youtube.com/@Mesflit',
      primary: false,
    },
  ],
};

export const FOCUS_AREAS = [
  {
    title: { tr: 'Linux & Sistem', en: 'Linux & Systems' },
    stack: {
      tr: 'Debian, Özel Çekirdek (BORE), GNOME, Nix, Python, Shell',
      en: 'Debian, Custom Kernel (BORE), GNOME, Nix, Python, Shell',
    },
  },
  {
    title: { tr: 'Android & Oyun', en: 'Android & Gaming' },
    stack: {
      tr: 'Godot 4, C#, Kotlin, GDScript, Emülasyon & Tersine Mühendislik',
      en: 'Godot 4, C#, Kotlin, GDScript, Emulation & Reverse Engineering',
    },
  },
  {
    title: { tr: 'Web & Araçlar', en: 'Web & Tooling' },
    stack: {
      tr: 'HTML/CSS/JS, TypeScript, Vite, GitHub Pages & Actions',
      en: 'HTML/CSS/JS, TypeScript, Vite, GitHub Pages & Actions',
    },
  },
];

/**
 * Repos intentionally hidden from the portfolio list
 * (e.g. this portfolio repo itself or raw media data repos).
 */
export const EXCLUDED_REPOS = new Set(['mesflit.github.io', 'opm']);

/**
 * Curated projects list.
 * - `id` matches the GitHub repository name so live stats merge automatically.
 * - `website` adds a direct "Site" button whenever the project has a live URL.
 * - `category`: 'linux' | 'android' | 'web'
 */
export const PROJECTS = [
  {
    id: 'mesaleos',
    name: 'Mesale OS',
    category: 'linux',
    featured: true,
    language: 'Python',
    stars: 1,
    website: 'https://mesflit.github.io/mesaleos/',
    repo: 'https://github.com/mesflit/mesaleos',
    description: {
      tr: 'Kendi kurduğun Linux masaüstü: Debian tabanı, en güncel çekirdek, sürücüler ve modüler GNOME kurulumu.',
      en: 'A Linux desktop you assemble yourself: Debian base with the newest kernel, drivers, and modular GNOME.',
    },
    tags: ['debian', 'gnome', 'os', 'distro', 'nix'],
  },
  {
    id: 'svz',
    name: 'SvZ (64-bit Android)',
    category: 'android',
    featured: true,
    language: 'C#',
    stars: 5,
    website: null,
    repo: 'https://github.com/mesflit/svz',
    description: {
      tr: "Samurai vs Zombies Defense 3.4.0'ın 64-bit Android portu: Godot 4 (C#) üzerinde yeniden yazılmış reklamsız Unity 3.4 çalışma zamanı.",
      en: 'Samurai vs Zombies Defense 3.4.0 on 64-bit Android: Unity 3.4 runtime re-implemented in Godot 4 (C#), ad-free.',
    },
    tags: ['godot', 'arm64', 'port', 'game'],
  },
  {
    id: 'kingside',
    name: 'Kingside',
    category: 'android',
    featured: true,
    language: 'Kotlin',
    stars: 0,
    website: null,
    repo: 'https://github.com/mesflit/kingside',
    description: {
      tr: 'Stockfish 17.1, 4 özel Kotlin motoru, Pass & Play ve AI vs AI Engine Arena içeren kompakt Material 3 Android satranç uygulaması.',
      en: 'Compact Material 3 Android chess app with Stockfish 17.1, 4 built-in Kotlin engines, Pass & Play, and Engine Arena.',
    },
    tags: ['chess', 'stockfish', 'material3', 'android'],
  },
  {
    id: 'mesale-play',
    name: 'Mesale Play',
    category: 'linux',
    featured: true,
    language: 'Python',
    stars: 0,
    website: null,
    repo: 'https://github.com/mesflit/mesale-play',
    description: {
      tr: 'Steam, Heroic, Lutris, Prism Launcher, Bottles, RetroArch ve emülatörlerdeki tüm oyunları tek tam ekran gamepad arayüzünde toplar.',
      en: 'Unified fullscreen gamepad library for Steam, Heroic, Lutris, Prism Launcher, Bottles, RetroArch, and emulators.',
    },
    tags: ['gaming', 'gamepad', 'launcher', 'steam'],
  },
  {
    id: 'mes-anime',
    name: 'MesAnime',
    category: 'web',
    featured: false,
    language: 'Python',
    stars: 0,
    website: 'https://mesflit.github.io/mes-anime/',
    repo: 'https://github.com/mesflit/mes-anime',
    description: {
      tr: 'GitHub Pages üzerinde çalışan, AES-128 HLS şifreli ve ayrı video depolarından beslenen modüler anime izleme platformu.',
      en: 'Encrypted AES-128 HLS anime streaming site hosted on GitHub Pages with decentralized repo-based catalogs.',
    },
    tags: ['hls', 'aes-128', 'streaming', 'github-pages'],
  },
  {
    id: 'linux',
    name: 'Mesale OS Kernel',
    category: 'linux',
    featured: false,
    language: 'Shell',
    stars: 1,
    website: null,
    repo: 'https://github.com/mesflit/linux',
    description: {
      tr: 'Masaüstü ve oyunlar için optimize edilmiş özel Linux çekirdeği: BORE zamanlayıcı, 1000 Hz preemption, NTSYNC, BBR ve Binder.',
      en: 'Custom Linux kernel tuned for desktop and games: BORE scheduler, 1000 Hz preemption, NTSYNC, BBR, and Binder.',
    },
    tags: ['kernel', 'bore', 'ntsync', 'bbr'],
  },
  {
    id: 'scp-cb-remaster-godot-android',
    name: 'SCP: CB Remaster Android',
    category: 'android',
    featured: false,
    language: 'GDScript',
    stars: 1,
    website: null,
    repo: 'https://github.com/mesflit/scp-cb-remaster-godot-android',
    description: {
      tr: 'SCP: Containment Breach Remaster v0.5.0 oyununun Vulkan Mobile destekli doğal Godot 4.6 Android portu (Nix Flakes ile derlenebilir).',
      en: 'Native Android Godot 4.6 (Vulkan Mobile) port of SCP: Containment Breach Remaster v0.5.0 built with Nix Flakes.',
    },
    tags: ['godot', 'vulkan', 'nix', 'reverse-engineering'],
  },
  {
    id: 'J2ME-Bloat',
    name: 'J2ME-Bloat',
    category: 'android',
    featured: false,
    language: 'C',
    stars: 2,
    website: null,
    repo: 'https://github.com/mesflit/J2ME-Bloat',
    description: {
      tr: 'J2ME Loader tabanlı Android Java ME emülatörü; 2D/3D klasik mobil oyunlar ve toplu ZIP içe aktarma desteği.',
      en: 'Java ME (J2ME) emulator for Android based on J2ME Loader, supporting 2D/3D titles and batch ZIP imports.',
    },
    tags: ['emulator', 'j2me', 'retro', 'android'],
  },
  {
    id: 'archive',
    name: 'Mesflit Archive',
    category: 'web',
    featured: false,
    language: 'Python',
    stars: 0,
    website: 'https://mesflit.github.io/archive/',
    repo: 'https://github.com/mesflit/archive',
    description: {
      tr: 'GitHub Releases ve GitHub Actions altyapısıyla otomatik derlenip yayınlanan statik dosya arşiv sitesi.',
      en: 'Automated static file archive website powered by GitHub Releases and GitHub Actions.',
    },
    tags: ['releases', 'actions', 'archive', 'github-pages'],
  },
  {
    id: 'garou-archive',
    name: 'Garou Archive',
    category: 'web',
    featured: false,
    language: 'CSS',
    stars: 0,
    website: 'https://mesflit.github.io/garou-archive/',
    repo: 'https://github.com/mesflit/garou-archive',
    description: {
      tr: 'Vite ve TypeScript ile geliştirilmiş karanlık temalı, tek dosyadan yönetilebilen One-Punch Man / Garou medya galerisi.',
      en: 'Dark, responsive One-Punch Man / Garou media gallery built with Vite, TypeScript, and GitHub Pages.',
    },
    tags: ['vite', 'typescript', 'gallery', 'media'],
  },
  {
    id: 'voidnote',
    name: 'Voidnote',
    category: 'web',
    featured: false,
    language: 'HTML',
    stars: 0,
    website: 'https://mesflit.github.io/voidnote/',
    repo: 'https://github.com/mesflit/voidnote',
    description: {
      tr: 'GitHub Pages üzerinde çalışan, sade ve dikkat dağıtmayan minimalist web not defteri.',
      en: 'Minimalist, distraction-free web notepad running directly on GitHub Pages.',
    },
    tags: ['notes', 'minimal', 'serverless'],
  },
  {
    id: 'link',
    name: 'Mes Link',
    category: 'web',
    featured: false,
    language: 'HTML',
    stars: 1,
    website: 'https://mesflit.github.io/link/',
    repo: 'https://github.com/mesflit/link',
    description: {
      tr: 'Sunucu gerektirmeden GitHub Pages üzerinde çalışan hafif, statik bağlantı kısaltıcı.',
      en: 'Lightweight serverless URL shortener running directly on GitHub Pages.',
    },
    tags: ['shortener', 'url', 'serverless'],
  },
  {
    id: 'soundfix_android',
    name: 'SoundFix Android',
    category: 'android',
    featured: false,
    language: 'Java',
    stars: 1,
    website: null,
    repo: 'https://github.com/mesflit/soundfix_android',
    description: {
      tr: 'Android cihazlarda ses yönlendirme ve oynatma sorunlarını gidermek için geliştirilmiş hafif yardımcı uygulama.',
      en: 'Lightweight Android utility app built to fix audio routing and playback quirks.',
    },
    tags: ['android', 'audio', 'utility'],
  },
];

export const LANGUAGE_COLORS = {
  Python: '#4b8bbe',
  Kotlin: '#a97bff',
  'C#': '#3fb950',
  GDScript: '#478cbf',
  C: '#8b949e',
  Shell: '#7ee787',
  HTML: '#e34c26',
  CSS: '#563d7c',
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Java: '#b07219',
  Rust: '#dea584',
  Go: '#00add8',
};
