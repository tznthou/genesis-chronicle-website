# Genesis Chronicle — Product Website

[![HTML5](https://img.shields.io/badge/HTML5-E34F26.svg)](https://developer.mozilla.org/docs/Web/HTML) [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4.0-38bdf8.svg)](https://tailwindcss.com/) [![Vanilla JS](https://img.shields.io/badge/Vanilla-JavaScript-f7df1e.svg)](https://developer.mozilla.org/docs/Web/JavaScript)

[中文](README.md)

Marketing website for the Genesis Chronicle desktop app — an AI-assisted Chinese light novel writing tool. Built with warm, humanistic design language instead of the typical cold-tech aesthetic.

![Preview](assets/images/new-hero.webp)

## What This Is

Genesis Chronicle helps Chinese light novel writers draft, edit, and publish stories with AI assistance. This repo is its product page — a static site that shows what the app does and gets people to download it.

No build tools, no framework, no dependencies to install. Just HTML, Tailwind via CDN, and vanilla JavaScript. The design leans into warm golds, terracotta, and wood tones — more late-night study than SaaS dashboard.

## Site Sections

| Section | Purpose |
|---------|---------|
| Hero | Above-the-fold pitch with product screenshot |
| Design showcase | Before/after of the v2.0.0 visual redesign |
| Pain points | Three scenarios describing writer frustrations |
| Templates | Four genre presets (fantasy, romance, isekai, sci-fi) |
| Features | AI writing, character analysis, visual generation, export |
| User stories | Testimonial-style usage cards |
| About | Design philosophy and team |
| Download | macOS / Windows / Linux download buttons |
| User guide | `docs.html` — getting started walkthrough |

## Tech Stack

| Tech | Role |
|------|------|
| HTML5 | Page structure |
| Tailwind CSS 4.0 | Styling (CDN, custom warm color tokens) |
| Vanilla JavaScript | Animations, interactions, GitHub Release API |
| Google Fonts | Noto Serif TC, Noto Sans TC, Inter, Crimson Text |
| Google Analytics | Traffic tracking |

## Local Development

It's a static site. Any HTTP server works:

```bash
# Python
python3 -m http.server 8000

# Node.js
npx serve .

# Or use VS Code's Live Server extension
```

Then open `http://localhost:8000`.

## Project Structure

```
.
├── index.html          # Landing page
├── docs.html           # User guide
├── css/
│   └── styles.css      # Custom styles (colors, fonts, animations)
├── js/
│   ├── main.js         # Interactions, GitHub API integration
│   └── animations.js   # Scroll animations, parallax
├── assets/
│   └── images/         # Product screenshots (webp)
├── robots.txt          # Search engine crawler rules
├── sitemap.xml         # Sitemap
├── favicon.ico
├── PRD.md              # Product requirements
└── design.md           # Design specification
```

## Color System

```
Primary
  warm-gold     #d4a574   CTAs and highlights
  clay-orange   #c17d5a   Secondary accent
  wood-brown    #8b7355   Decorative elements

Background
  bg-dark       #1a1612   Warm dark brown, main background
  bg-light      #2a2420   Warm gray, cards and overlays

Text
  text-primary  #e8e3da   Off-white, body text
  text-secondary #b8afa4  Muted, secondary text
```

## Related

| Project | Description |
|---------|-------------|
| [Otherworldly-Creation](https://github.com/tznthou/Otherworldly-Creation) | Genesis Chronicle desktop app (Tauri + React + Rust) |

## License

All Rights Reserved © tznthou

## Author

**tznthou** — [GitHub](https://github.com/tznthou) · tznthou@gmail.com
