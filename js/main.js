/**
 * Application Bootstrap & State Coordinator
 */

import { PROJECTS } from './data.js';
import { syncWithGitHub } from './github.js';
import {
  getThemeIcon,
  renderFilters,
  renderFooterLinks,
  renderProfile,
  renderProjects,
} from './render.js';

const THEME_STORAGE_KEY = 'mesflit_theme';

const state = {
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
  }
}

function updateSyncBadge() {
  const syncEl = document.getElementById('sync-status');
  if (!syncEl) return;
  syncEl.textContent =
    state.syncState === 'live'
      ? 'Live GitHub data'
      : state.syncState === 'offline'
        ? 'Static catalog'
        : 'Synced with GitHub';
}

function renderAll() {
  renderProfile(state);
  renderFilters(state);
  renderProjects(state);
  updateSyncBadge();
}

function bindEvents() {
  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    const next = state.theme === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage restrictions
    }
    applyTheme(next);
  });

  document.getElementById('filter-tabs')?.addEventListener('click', (event) => {
    const btn = event.target.closest('button[data-filter]');
    if (!btn) return;
    state.activeFilter = btn.dataset.filter;
    renderFilters(state);
    renderProjects(state);
  });

  const searchInput = document.getElementById('project-search');
  searchInput?.addEventListener('input', (event) => {
    state.searchQuery = event.target.value;
    renderProjects(state);
  });

  // '/' focuses search, 'Escape' clears & blurs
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
    renderAll();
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
