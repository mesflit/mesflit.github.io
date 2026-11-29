/**
 * Application Bootstrap & State Coordinator
 */

import { PROJECTS } from './data.js';
import { syncWithGitHub } from './github.js';
import { getInitialLang, saveLang, t } from './i18n.js';
import {
  getThemeIcon,
  renderFilters,
  renderFooterLinks,
  renderProfile,
  renderProjects,
} from './render.js';

const THEME_STORAGE_KEY = 'mesflit_theme';

const state = {
  lang: getInitialLang(),
  theme: 'dark',
  projects: [...PROJECTS],
  activeFilter: 'all',
  searchQuery: '',
  syncState: 'idle', // 'idle' | 'live' | 'offline'
};

function getInitialTheme() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore storage restrictions
  }
  return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  const btn = document.getElementById('theme-toggle');
  if (btn) {
    btn.innerHTML = getThemeIcon(theme);
    btn.setAttribute('aria-label', t(state.lang, 'themeToggle'));
    btn.setAttribute('title', t(state.lang, 'themeToggle'));
  }
}

function applyStaticTranslations() {
  const { lang } = state;
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(lang, key);
  });

  const searchInput = document.getElementById('project-search');
  if (searchInput) {
    searchInput.placeholder = t(lang, 'searchPlaceholder');
    searchInput.setAttribute('aria-label', t(lang, 'searchAria'));
  }

  const langBtn = document.getElementById('lang-toggle');
  if (langBtn) {
    langBtn.textContent = lang === 'tr' ? 'EN' : 'TR';
    langBtn.setAttribute('aria-label', t(lang, 'langToggle'));
    langBtn.setAttribute('title', t(lang, 'langToggle'));
  }

  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.setAttribute('aria-label', t(lang, 'themeToggle'));
    themeBtn.setAttribute('title', t(lang, 'themeToggle'));
  }

  updateSyncBadge();
}

function updateSyncBadge() {
  const syncEl = document.getElementById('sync-status');
  if (!syncEl) return;
  const key =
    state.syncState === 'live'
      ? 'syncLive'
      : state.syncState === 'offline'
        ? 'syncOffline'
        : 'syncIdle';
  syncEl.textContent = t(state.lang, key);
}

function renderAll() {
  applyStaticTranslations();
  renderProfile(state);
  renderFilters(state);
  renderProjects(state);
}

function bindEvents() {
  // Language switcher
  document.getElementById('lang-toggle')?.addEventListener('click', () => {
    state.lang = state.lang === 'tr' ? 'en' : 'tr';
    saveLang(state.lang);
    renderAll();
  });

  // Theme switcher
  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    const next = state.theme === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage restrictions
    }
    applyTheme(next);
  });

  // Category filter tabs (event delegation)
  document.getElementById('filter-tabs')?.addEventListener('click', (event) => {
    const btn = event.target.closest('button[data-filter]');
    if (!btn) return;
    state.activeFilter = btn.dataset.filter;
    renderFilters(state);
    renderProjects(state);
  });

  // Instant project search
  const searchInput = document.getElementById('project-search');
  searchInput?.addEventListener('input', (event) => {
    state.searchQuery = event.target.value;
    renderProjects(state);
  });

  // '/' shortcut focuses search, 'Escape' clears & blurs
  document.addEventListener('keydown', (event) => {
    if (!searchInput) return;
    const tag = document.activeElement?.tagName;
    if (event.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA' && !event.metaKey && !event.ctrlKey) {
      event.preventDefault();
      searchInput.focus();
    } else if (event.key === 'Escape' && document.activeElement === searchInput) {
      if (searchInput.value) {
        searchInput.value = '';
        state.searchQuery = '';
        renderProjects(state);
      }
      searchInput.blur();
    }
  });
}

async function hydrateFromGitHub() {
  try {
    const merged = await syncWithGitHub(PROJECTS);
    state.projects = merged;
    state.syncState = 'live';
    renderProfile(state);
    renderFilters(state);
    renderProjects(state);
    updateSyncBadge();
  } catch {
    state.syncState = 'offline';
    updateSyncBadge();
  }
}

function init() {
  applyTheme(getInitialTheme());
  renderFooterLinks();
  renderAll();
  bindEvents();
  hydrateFromGitHub();
}

document.addEventListener('DOMContentLoaded', init);
