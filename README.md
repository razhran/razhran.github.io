<div align="center">
  <img src="assets/brand/signature.png" alt="Raed AlZahrani signature" width="150" />
  <h1>RAZHRAN.CV</h1>
  <p><strong>Personal identity. Creative work. Professional journey.</strong></p>
  <p>A bilingual personal website and digital portfolio by Raed AlZahrani.</p>
  <a href="https://razhran.cv"><img alt="Live website" src="https://img.shields.io/badge/Website-razhran.cv-18181b?style=flat-square"></a>
  <img alt="Version 1.2.0-beta.5" src="https://img.shields.io/badge/Version-1.2.0--beta.5-18181b?style=flat-square">
  <img alt="GitHub Pages" src="https://img.shields.io/badge/Hosting-GitHub%20Pages-18181b?style=flat-square&logo=github">
  <img alt="Vanilla JavaScript" src="https://img.shields.io/badge/Vanilla-JavaScript-18181b?style=flat-square&logo=javascript">
  <br><br>
  <a href="https://razhran.cv"><strong>Explore the website ↗</strong></a>
</div>

---

## Overview

**RAZHRAN.CV** is my personal corner of the web — a place to share my graphic design work, independent software projects, professional background, and selected resources.

The website brings my interests in design, technology, and mechanical maintenance engineering together in a single experience. Rather than presenting the same layout on every device, it adapts to the way visitors interact with it: a compact personal profile on mobile and a spacious portfolio on larger screens.

## Features

| Feature | Description |
| :--- | :--- |
| Dual experience | Distinct mobile and desktop/tablet layouts. |
| Personal & professional modes | Two profile presentations with relevant contact links and content. |
| Bilingual interface | Arabic and English, with RTL and LTR layout support. |
| Adaptive appearance | Light and dark themes with locally saved preferences. |
| Project showcase | Interactive project covers, original app icons, and featured projects. |
| Design gallery | Masonry-style gallery, filters, optimized thumbnails, and an interactive image viewer. |
| Professional credentials | A structured professional profile and selected certificate previews. |
| Content archive | Code-based access to shared files, articles, applications, galleries, videos, links, and tools. |
| Live presence | A personal-only activity card with artwork, platform, description, and a live elapsed timer. |

## Selected projects

| Project | Description |
| :--- | :--- |
| [Portal](https://juportal.online) | A student-led services platform for Jubail Industrial College. |
| [Darahim](https://github.com/razhran/Darahim) | A local-first personal expense and budget manager. |
| [TAMM](https://github.com/razhran/TAMM) | A browser extension for personal form autofill. |
| [Talagh](https://github.com/razhran/Talagh) | A vocabulary learning and review experience. |
| ANDUS | An interactive web game featuring a story and challenges. |
| [MMET Project 472](https://github.com/razhran/MMETProject472) | An engineering companion tool developed for my graduation project. |

## How it works

The portfolio is built as a static website using HTML, CSS, and vanilla JavaScript. Content is separated from rendering logic so that projects, design works, certificates, and archive entries can be maintained without rebuilding the entire website.

Navigation uses hash-based routes. Language, appearance, and profile preferences are stored locally in the browser.

### RAZHRAN Control

The live activity card is powered by a separate service built with Cloudflare Workers and D1. The public website reads activity information from its public API, while publishing and managing activities take place through a protected dashboard.

```mermaid
flowchart LR
    A[Private control dashboard] --> B[Cloudflare Worker]
    B <--> C[(D1 database)]
    B -->|Public read-only API| D[RAZHRAN.CV]
```

The website remains usable even when no activity is published. The presence card appears only on the personal homepage and is hidden in professional mode.

### Content archive

Archive entries are defined in a dedicated JavaScript data file. Each entry has its own access code and may have scheduled visibility dates. Direct links can use `?code=9001#archive`.

Codes `9001`–`9009` are reserved for demonstration content in this release. The archive is a discovery and presentation feature, not an authentication system: content and access codes included in a public static repository must not be treated as private.

## Technology stack

- **HTML5** — semantic structure and page sections.
- **CSS3** — responsive layouts, themes, animations, and visual components.
- **Vanilla JavaScript** — routing, rendering, interactions, and preferences.
- **WebP / PNG** — optimized artwork, thumbnails, and project identity assets.
- **GitHub Pages** — static website hosting.
- **Cloudflare Workers & D1** — separate live presence service.

No frontend framework, package installation, or build step is required for the website.

## Project structure

```text
razhran.github.io/
├── index.html
├── CNAME
├── README.md
├── data/
│   ├── projects.js
│   ├── designs.js
│   ├── certificates.js
│   └── archive.js
├── scripts/
│   ├── app.js
│   ├── projects.js
│   ├── gallery.js
│   ├── credentials.js
│   └── archive.js
├── styles/
│   ├── base.css
│   ├── projects.css
│   ├── gallery.css
│   ├── credentials.css
│   ├── calendar.css
│   ├── archive.css
│   └── presence.css
├── assets/
│   ├── brand/
│   ├── projects/
│   ├── designs/
│   │   ├── thumbnails/
│   │   └── originals/
│   └── archive/
│       └── presets/
└── docs/
    ├── CONTENT.md
    ├── ARCHIVE.md
    └── CHANGELOG.md
```

## Run locally

Clone the repository:

```bash
git clone https://github.com/razhran/razhran.github.io.git
cd razhran.github.io
```

Start a local HTTP server using Python 3:

```bash
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in your browser.

The static pages run locally without API credentials. Live presence requires access to the existing public endpoint.

## Content maintenance

| File | Responsibility |
| :--- | :--- |
| `data/projects.js` | Project names, descriptions, icons, links, and display order. |
| `data/designs.js` | Design gallery entries, categories, and image references. |
| `data/certificates.js` | Professional information and certificate previews. |
| `data/archive.js` | Archive templates, codes, and visibility schedules. |
| `styles/presence.css` | Live activity card styling. |

See [Content guide](docs/CONTENT.md) and [Archive guide](docs/ARCHIVE.md) for additional details.

## Deployment

The website is designed for static hosting through GitHub Pages. Publish the repository root and retain the `CNAME` file for the custom domain `razhran.cv`.

The RAZHRAN Control backend is maintained separately. Never commit dashboard credentials, API write keys, or private documents to this public repository.

## Latest update — V1.1.3

- Moved live presence from the archive to the bottom of the personal homepage.
- Introduced an English-only activity card with a framed cover and left-aligned text.
- Added a green live indicator and an elapsed activity timer.
- Replaced placeholder presence artwork with five selected covers and app icons.
- Integrated the original Portal, Darahim, TAMM, ANDUS, and Talagh icons into existing interactive project covers.
- Retained the existing public API integration and bilingual portfolio experience.

See [CHANGELOG.md](docs/CHANGELOG.md) for previous updates.

## Development approach

This project is developed through **vibe coding**, combining my own creative direction, interface design, content curation, and iterative AI-assisted implementation.

The goal is to turn personal ideas into polished, practical digital experiences while keeping the codebase lightweight and maintainable.

## Copyright & usage

Copyright © 2026 Raed AlZahrani. All rights reserved.

The website's original visual identity, personal content, and original design works belong to their respective rights holders. Third-party artwork, logos, and trademarks belong to their respective owners.

Public availability of this repository does not grant permission to reuse personal information, artwork, branding, or source code. No open-source license is granted by this README.

## Author

**Raed AlZahrani** — Graphic designer · Hobbyist vibe coder · Mechanical Maintenance Engineering Technology graduate

[Website](https://razhran.cv) · [GitHub](https://github.com/razhran) · [X](https://x.com/razhran) · [Email](mailto:rudyzhrani@gmail.com)

---

<div align="center">
  <sub>Designed with intention. Built from scratch. Continuously evolving.</sub>
  <br>
  <sub>RAZHRAN.CV © 2026</sub>
</div>


### V1.1.3

Personal profiles now link to [YouTube (@8epb)](https://www.youtube.com/@8epb) instead of Discord. The presence card supports a Spotify live state (track, artist, album art, progress, and a Spotify track link) while preserving the existing Custom status card.


### V1.1.4
Responsive project cover alignment and Arabic typography fallback. Thmanyah Sans is used when installed locally; IBM Plex Sans Arabic is the web fallback. No Thmanyah font files are distributed.

## Beta 2
Continuous page gradient; subtle original star backdrop; full brand mark on folders; revised SVG icons.

### Experimental 1.2.0-beta.3

New branded folder artwork and a continuous background featuring the original star. This is a local preview, not a production release. See `docs/IDENTITY-BETA.md`.

### Experimental 1.2.0-beta.4

Refined folder stamp alignment and contrast, quieter dark-mode star, updated signature artwork, and corrected WhatsApp SVG on desktop and mobile.


### Experimental 1.2.0-beta.5

Quieter star on the home and inner pages, redesigned desktop homepage project compositions, and a unified archive search with a short bilingual guide. Catalog artwork, archive codes and API are unchanged.
