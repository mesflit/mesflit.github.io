/**
 * Pure DOM Rendering Module
 * Renders profile, focus areas, filter tabs, compact project cards, and footer links.
 */

import { FOCUS_AREAS, LANGUAGE_COLORS, PROFILE } from './data.js';
import { pickText, t } from './i18n.js';

const ICONS = {
  github: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.85.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.72 0 0 .84-.28 2.75 1.05a9.35 9.35 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.63 1.03 2.75 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2z"/></svg>`,
  youtube: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.82.42A2.5 2.5 0 0 0 2.42 7.2 26.2 26.2 0 0 0 2 12a26.2 26.2 0 0 0 .42 4.81 2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77c.28-1.58.42-3.19.42-4.81 0-1.62-.14-3.23-.42-4.81zM10 15.1V8.9L15.4 12 10 15.1z"/></svg>`,
  arrowUpRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>`,
  star: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2.75 2.84 5.75 6.35.92-4.6 4.48 1.09 6.32L12 17.24l-5.68 2.98 1.09-6.32-4.6-4.48 6.35-.92L12 2.75z"/></svg>`,
  code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m8 18-6-6 6-6"/><path d="m16 6 6 6-6 6"/></svg>`,
  sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
  moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>`,
};

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function getThemeIcon(theme) {
  return theme === 'light' ? ICONS.moon : ICONS.sun;
}

export function renderProfile(state) {
  const { lang, projects } = state;

  document.getElementById('hero-role').textContent = pickText(PROFILE.role, lang);
  document.getElementById('hero-bio').textContent = pickText(PROFILE.bio, lang);

  // Action buttons
  const actionsEl = document.getElementById('hero-links');
  actionsEl.innerHTML = PROFILE.links
    .map((link) => {
      const icon = ICONS[link.id] || ICONS.arrowUpRight;
      const cls = link.primary ? 'btn btn-primary' : 'btn';
      return `<a class="${cls}" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${icon}<span>${escapeHtml(link.label)}</span></a>`;
    })
    .join('');

  // Compact live metrics
  const liveCount = projects.filter((p) => Boolean(p.website)).length;
  const totalStars = projects.reduce((sum, p) => sum + (p.stars || 0), 0);
  const sinceText =
    lang === 'tr'
      ? `<span><strong>${PROFILE.sinceYear}</strong>${t(lang, 'statSince')}</span>`
      : `${t(lang, 'statSince')} <strong>${PROFILE.sinceYear}</strong>`;

  const statsEl = document.getElementById('hero-stats');
  statsEl.innerHTML = `
    <span class="hero-stat-item"><strong>${projects.length}</strong> ${escapeHtml(t(lang, 'statProjects'))}</span>
    <span class="stat-sep" aria-hidden="true">·</span>
    <span class="hero-stat-item"><strong>${liveCount}</strong> ${escapeHtml(t(lang, 'statLive'))}</span>
    <span class="stat-sep" aria-hidden="true">·</span>
    <span class="hero-stat-item"><strong>${totalStars}</strong> ${escapeHtml(t(lang, 'statStars'))}</span>
    <span class="stat-sep" aria-hidden="true">·</span>
    <span class="hero-stat-item">${sinceText}</span>
  `;

  // Focus & Stack compact 3-column strip
  const focusEl = document.getElementById('focus-grid');
  focusEl.innerHTML = FOCUS_AREAS.map(
    (item) => `
      <div class="focus-item">
        <h3 class="focus-title">${escapeHtml(pickText(item.title, lang))}</h3>
        <p class="focus-stack">${escapeHtml(pickText(item.stack, lang))}</p>
      </div>
    `
  ).join('');
}

export function renderFilters(state) {
  const { lang, projects, activeFilter } = state;

  const counts = {
    all: projects.length,
    live: projects.filter((p) => Boolean(p.website)).length,
    linux: projects.filter((p) => p.category === 'linux').length,
    android: projects.filter((p) => p.category === 'android').length,
    web: projects.filter((p) => p.category === 'web').length,
  };

  const tabs = [
    { id: 'all', label: t(lang, 'filterAll'), count: counts.all },
    { id: 'live', label: t(lang, 'filterLive'), count: counts.live, isLive: true },
    { id: 'linux', label: t(lang, 'filterLinux'), count: counts.linux },
    { id: 'android', label: t(lang, 'filterAndroid'), count: counts.android },
    { id: 'web', label: t(lang, 'filterWeb'), count: counts.web },
  ];

  const filterBar = document.getElementById('filter-tabs');
  filterBar.innerHTML = tabs
    .map((tab) => {
      const pressed = activeFilter === tab.id ? 'true' : 'false';
      const dot = tab.isLive ? '<span class="live-dot" aria-hidden="true"></span>' : '';
      return `
        <button
          type="button"
          class="filter-tab"
          data-filter="${tab.id}"
          aria-pressed="${pressed}"
        >${dot}<span>${escapeHtml(tab.label)}</span><span class="tab-count">${tab.count}</span></button>
      `;
    })
    .join('');
}

export function filterProjects(projects, activeFilter, query, lang) {
  const q = query.trim().toLowerCase();

  return projects.filter((project) => {
    if (activeFilter === 'live' && !project.website) return false;
    if (activeFilter !== 'all' && activeFilter !== 'live' && project.category !== activeFilter) {
      return false;
    }

    if (!q) return true;

    const haystack = [
      project.name,
      project.id,
      project.language,
      pickText(project.description, lang),
      ...(project.tags || []),
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(q);
  });
}

export function renderProjects(state) {
  const { lang, projects, activeFilter, searchQuery } = state;
  const filtered = filterProjects(projects, activeFilter, searchQuery, lang);

  document.getElementById('projects-count').textContent = `${filtered.length}/${projects.length}`;

  const gridEl = document.getElementById('projects-grid');

  if (filtered.length === 0) {
    gridEl.innerHTML = `<div class="empty-state">${escapeHtml(t(lang, 'emptySearch'))}</div>`;
    return;
  }

  gridEl.innerHTML = filtered
    .map((project) => {
      const primaryUrl = project.website || project.repo;
      const desc = pickText(project.description, lang);
      const langColor = LANGUAGE_COLORS[project.language] || '#8b949e';

      const featuredBadge = project.featured
        ? `<span class="featured-tag">${escapeHtml(t(lang, 'featuredBadge'))}</span>`
        : '';

      const starHtml =
        project.stars > 0
          ? `<span class="star-meta" title="${project.stars} ${escapeHtml(t(lang, 'statStars'))}">${ICONS.star}<span>${project.stars}</span></span>`
          : '';

      const liveBtnHtml = project.website
        ? `<a class="link-chip link-chip-live" href="${escapeHtml(project.website)}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(t(lang, 'openLiveTitle'))}"><span>${escapeHtml(t(lang, 'liveSiteBtn'))}</span>${ICONS.arrowUpRight}</a>`
        : '';

      const repoBtnHtml = `
        <a class="link-chip" href="${escapeHtml(project.repo)}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(t(lang, 'openRepoTitle'))}">${ICONS.code}<span>${escapeHtml(t(lang, 'sourceCodeBtn'))}</span></a>
      `;

      return `
        <article class="project-card">
          <div class="project-top">
            <div class="project-header">
              <div class="project-title-wrap">
                <a class="project-title" href="${escapeHtml(primaryUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(project.name)}</a>
                ${featuredBadge}
              </div>
            </div>
            <p class="project-desc">${escapeHtml(desc)}</p>
          </div>
          <div class="project-footer">
            <div class="project-meta">
              <span class="lang-meta">
                <span class="lang-dot" style="background-color: ${escapeHtml(langColor)};" aria-hidden="true"></span>
                <span>${escapeHtml(project.language)}</span>
              </span>
              ${starHtml}
            </div>
            <div class="project-links">
              ${liveBtnHtml}
              ${repoBtnHtml}
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

export function renderFooterLinks() {
  const footerLinksEl = document.getElementById('footer-links');
  footerLinksEl.innerHTML = PROFILE.links
    .map((link) => {
      const icon = ICONS[link.id] || ICONS.arrowUpRight;
      return `<a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${icon}<span>${escapeHtml(link.label)}</span></a>`;
    })
    .join('');
}
