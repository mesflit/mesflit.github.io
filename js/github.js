/**
 * GitHub Live Sync Module
 * --------------------------------------------------------------------------
 * Enriches curated projects with live star counts & detects any newly added
 * public repositories (including auto-detected GitHub Pages live sites).
 * Uses sessionStorage caching to avoid hitting GitHub API rate limits.
 */

import { EXCLUDED_REPOS, GITHUB_USER } from './data.js';

const CACHE_KEY = `gh_repos_cache_${GITHUB_USER}_v1`;
const CACHE_TTL_MS = 15 * 60 * 1000;

function readCache() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Date.now() - parsed.ts > CACHE_TTL_MS) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

function writeCache(data) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data }));
  } catch {
    // Ignore quota or privacy mode errors
  }
}

function inferCategory(repo) {
  const hay = `${repo.name} ${repo.description || ''} ${repo.language || ''}`.toLowerCase();
  if (/(android|godot|kotlin|j2me|chess|game|apk)/.test(hay)) return 'android';
  if (/(linux|kernel|debian|gnome|nixos|shell|distro|mesale)/.test(hay)) return 'linux';
  return 'web';
}

function detectLiveUrl(repo) {
  if (repo.homepage && /^https?:\/\//i.test(repo.homepage.trim())) {
    return repo.homepage.trim();
  }
  if (repo.has_pages) {
    return `https://${GITHUB_USER}.github.io/${repo.name}/`;
  }
  return null;
}

export async function syncWithGitHub(curatedProjects) {
  let repos = readCache();

  if (!repos) {
    const url = `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`;
    const response = await fetch(url, {
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (!response.ok) {
      throw new Error(`GitHub API returned ${response.status}`);
    }
    repos = await response.json();
    writeCache(repos);
  }

  const repoMap = new Map(repos.map((repo) => [repo.name.toLowerCase(), repo]));
  const seen = new Set();

  // 1. Enrich curated projects with live metadata
  const merged = curatedProjects.map((project) => {
    const key = project.id.toLowerCase();
    seen.add(key);
    const live = repoMap.get(key);
    if (!live) return project;

    return {
      ...project,
      stars: typeof live.stargazers_count === 'number' ? live.stargazers_count : project.stars,
      language: project.language || live.language || 'Code',
      website: project.website || detectLiveUrl(live),
      updatedAt: live.pushed_at || live.updated_at || null,
    };
  });

  // 2. Append any newly published public non-fork repos automatically
  for (const repo of repos) {
    const key = repo.name.toLowerCase();
    if (seen.has(key) || repo.fork || repo.archived || EXCLUDED_REPOS.has(repo.name)) {
      continue;
    }
    merged.push({
      id: repo.name,
      name: repo.name,
      category: inferCategory(repo),
      featured: false,
      language: repo.language || 'Code',
      stars: repo.stargazers_count || 0,
      website: detectLiveUrl(repo),
      repo: repo.html_url,
      description: {
        tr: repo.description || 'GitHub üzerinde yayınlanan açık kaynak proje.',
        en: repo.description || 'Open-source repository published on GitHub.',
      },
      tags: Array.isArray(repo.topics) ? repo.topics : [],
      updatedAt: repo.pushed_at || repo.updated_at || null,
    });
  }

  return merged;
}
