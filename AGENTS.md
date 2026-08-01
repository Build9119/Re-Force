# AGENTS.md

## Current state

- Static single-page site: `index.html` + `styles.css` + `app.js`. No build step, no package manifest, no tests, no CI.
- "Brutalist Print" design system implemented as CSS custom properties at the top of `styles.css`. When restyling, prefer editing those tokens over hardcoded values. Signature accent is `--accent: #ff3e00`; all radii are `0`; borders are 2px/4px rules; no shadows.
- `index.html` sections: hero, manifesto, capabilities, index, numbers (data table), contact. New sections should snap to the 4px grid and keep the 12-column frame (grid columns are set on `body`).

## Workflow

- No toolchain — preview by serving the directory statically (e.g. `python3 -m http.server 8080`).
- No tests or lint configured. Verify changes by opening the page and checking layout at 1024px and 720px breakpoints plus `prefers-reduced-motion`.
- Fonts (Inter, Space Grotesk) load from Google Fonts; the page is not usable offline as-is.
