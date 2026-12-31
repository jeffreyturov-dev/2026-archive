# Proof & Memory — My 2026 Archive

A personal, interactive archive of **Veysel Artur Rodrigues Adaga's 2026**: family memories, production AI systems, open-source projects, build challenges, and the lessons worth carrying into 2027.

Built for the **DEV New Year Challenge — Build Your 2026 Archive** prompt.

- **Live archive:** https://jeffreyturov-dev.github.io/2026-archive/
- **DEV archive submission:** see `article.md`
- **DEV 2027 goals submission:** see `goals-article.md`
- **Owner:** Veysel Artur Rodrigues Adaga / Adaga Solutions
- **Data snapshot:** 31 December 2026

## Why this archive

The projects look varied at first: oral-history tools, offline bird identification, hotel booking agents, voice reception, biometric creative coding, release observability, and MCP infrastructure. The archive surfaces the common thread: **technology should preserve something—time, privacy, memory, attention, or proof.**

This is a curated personal archive, not an automated activity dump. Each of the 17 moments was selected and written in the first person, with a lesson and a public source. The repository deliberately excludes private business records, credentials, unreleased client information, and personal family media.

## Features

- 17 sourced moments, chronologically sorted
- Category filters and instant full-text search across stories, lessons, and tags
- Public 2026 metrics with source links
- Monthly archive-density visualization derived from the actual data
- Responsive desktop/mobile layouts and keyboard-visible focus states
- Reduced-motion support, semantic landmarks, skip link, and live result counts
- Static HTML/CSS/JavaScript; no build step, runtime dependencies, trackers, cookies, or remote fonts
- Eight deterministic Node.js tests, including data integrity and filter composition

## Run locally

Requires Python 3 for the static server and Node.js 20+ for tests.

```bash
python3 -m http.server 4173
# open http://localhost:4173

npm test
```

No `npm install` is needed.

## Data provenance

The headline metrics are a dated public snapshot, not a claim of real-time analytics:

- **17 new public, non-fork repositories created in 2026:** GitHub REST API, public repositories for `jeffreyturov-dev`, filtered by `created_at` and `fork == false` on 31 December 2026, including this archive.
- **27 DEV articles published in 2026 before the New Year submissions:** DEV public articles API for `jeffreyturov`, filtered by `published_at` on 31 December 2026. This includes posts published under organizations through the same author account and excludes the two New Year Challenge articles themselves.
- **20 public Apify Actors:** authenticated private inventory of the owner's Apify account on 31 December 2026; all 20 public Actors reported `PAY_PER_EVENT`. Two private Actors were excluded.
- **6 Yasha Voice languages:** the production multilingual router documented in the project portfolio: French, English, German, Spanish, Portuguese, and Turkish.

Individual cards link to the corresponding public repository, DEV article, or live product. The archive itself is static; it does not re-fetch these counters in visitors' browsers.

## Project structure

```text
index.html          Semantic page and content sections
styles.css          Responsive editorial design
app.js              DOM rendering and UI state
data.js             Curated personal archive and sourced metrics
lib.js              Pure filtering, sorting, aggregation, and validation
assets/             Favicon and real browser screenshots
tests/              Node test suite
article.md          DEV challenge submission
.github/workflows/  GitHub Pages deployment
```

## Verification

The release checklist is:

1. `npm test`
2. Serve the repository locally and verify desktop and mobile renders in Chromium.
3. Exercise every category filter, combined search/reset behavior, and source links.
4. Confirm no browser console errors, horizontal overflow, or failed local resources.
5. Deploy through GitHub Pages and read back the public URL.

Screenshots in `assets/` are real browser captures of this archive, not mockups.

## License and personal content

Code is available under the MIT License. The personal stories, names, and archive copy remain the author's content; this license is not a license to impersonate the author or reuse private-family narratives as marketing material.
