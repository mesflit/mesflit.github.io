# mesflit.github.io

Compact, modular personal developer portfolio — **https://mesflit.github.io/**

## Architecture

Zero-build static site built with semantic HTML, vanilla CSS, and ES Modules — deployed directly via GitHub Pages.

```text
.
├── index.html          # Semantic structure and SEO metadata
├── favicon.svg         # Custom vector monogram favicon
├── robots.txt          # Search engine crawl rules
├── sitemap.xml         # Sitemap
├── css/
│   ├── tokens.css      # Design tokens (dark/light themes, typography, spacing)
│   ├── base.css        # Reset, typography, layout primitives, accessibility
│   └── components.css  # Header, hero/about, focus strip, filters, project cards, footer
└── js/
    ├── data.js         # Single source of truth: profile, links, focus areas, and projects
    ├── github.js       # Live GitHub API sync (stars + new repos + live Pages detection)
    ├── render.js       # Pure DOM rendering components
    └── main.js         # App bootstrap, theme toggle, filtering, and search
```

## Customization

- **Bio, links & projects:** Edit [`js/data.js`](./js/data.js).
- **Live project websites:** Set a project's `website` URL to automatically display a **Live ↗** button on its card and include it under the **Live Sites** filter.
- **New GitHub repos:** Newly published public repositories (and their GitHub Pages URLs) are detected automatically by `js/github.js`.
- **Theme colors:** Adjust the CSS variables in [`css/tokens.css`](./css/tokens.css).
