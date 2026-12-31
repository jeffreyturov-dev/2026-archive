---
title: "Proof & Memory: My Interactive 2026 Archive"
description: "Seventeen real moments from my 2026—family voices, production AI, open source, and the lessons worth carrying into 2027."
tags: devchallenge,newyearchallenge,showdev,javascript
cover_image: https://jeffreyturov-dev.github.io/2026-archive/assets/archive-cover.png
---

*This is a submission for the [DEV New Year Challenge: Build Your 2026 Archive](https://dev.to/challenges/new-year-2026-12-30)*

I ended 2026 with a strange collection of work: my father’s stories, my mother-in-law’s recipes, offline bird identification for my kids, a hotel voice receptionist, agent traces, biometric reading, MCP recovery runbooks, and a growing set of public APIs.

A repository list did not explain why those things belonged in the same year. So I built an archive instead.

**Live archive:**  
{% embed https://jeffreyturov-dev.github.io/2026-archive/ %}

**Public source:**  
{% github https://github.com/jeffreyturov-dev/2026-archive %}

## What I built

**Proof & Memory** is a personal, interactive archive of **17 real moments from my 2026**. Every moment has a first-person story, a lesson I want to keep, and a link to public evidence: a repository, technical article, or live product.

The archive has five filters:

- Personal and family
- Real-world client work
- AI infrastructure
- Build challenges
- Milestones

Search also covers the descriptions, lessons, and tags. A monthly visualization is calculated from the archive entries rather than hardcoded. The note to my future self closes the loop with one intention for 2027: **go deeper, build fewer promises, and keep more receipts.**

## The thread I found

The projects were not as unrelated as they looked.

The family tools used local AI to preserve voices without giving away private recordings. The offline nature tools tried to send my kids back outside. The hotel systems had to survive real availability, reservations, and caller languages. The agent and MCP projects increasingly revolved around tests, traces, explicit limitations, and inspectable evidence.

The common theme became:

> **Technology should preserve something—time, privacy, memory, attention, or proof.**

That sentence now sits at the center of the archive.

## A dated public snapshot

The archive opens with four public metrics, measured on **31 December 2026**:

- **17** new public, non-fork GitHub repositories created in 2026, including this archive
- **27** DEV articles published in 2026 before the two New Year submissions, including organization posts
- **20** public Apify Actors in my authenticated inventory, all using `PAY_PER_EVENT`
- **6** languages in the production Yasha Voice router

These are deliberately labeled as a dated snapshot, not live analytics. The static site does not call GitHub, DEV, or Apify from a visitor’s browser.

## How I built it

I kept the stack deliberately small:

- Semantic HTML
- Responsive CSS with a warm editorial visual language
- Vanilla JavaScript modules
- Pure functions for sorting, filtering, aggregation, and validation
- Node’s built-in test runner
- GitHub Pages for deployment

There is no framework, build step, runtime package, analytics script, cookie, remote font, or tracking pixel. All of the personal copy and source data live in the repository, and filters never leave the page.

The data validator rejects duplicate IDs, missing story fields, dates outside 2026, and non-HTTPS evidence links. The monthly chart and result counters are derived from the same source entries, so they cannot silently drift apart.

## Real verification

I ran **8 deterministic tests**, all passing. They cover data integrity, chronological sorting without mutation, category filters, case-insensitive search, combined search and category filtering, monthly totals, UTC date formatting, and malformed source detection.

I also exercised the site in Chromium at **1440 px** and **390 px**:

- all 17 initial cards rendered;
- category filtering returned the expected counts;
- combined search found the correct family archive;
- empty state and reset worked;
- all 17 source links were unique HTTPS URLs;
- neither viewport had horizontal overflow;
- there were no browser console errors or failed local resources.

The screenshots below are real captures of the deployed project’s source, not design mockups.

![The desktop archive with its public snapshot and interactive timeline](https://jeffreyturov-dev.github.io/2026-archive/assets/archive-desktop.png)

![The mobile archive, reflowed into a single-column timeline](https://jeffreyturov-dev.github.io/2026-archive/assets/archive-mobile.png)

## What I learned

The most useful part was not adding another project before midnight. It was rereading the year and noticing which claims still had evidence behind them.

Some entries are polished products. Others are foundations or challenge experiments. I tried not to blur that distinction. A personal archive becomes much more valuable when it records both the outcome and the limitation.

My favorite realization is that the family archives and the production systems belong in the same story. Both were about preserving something that mattered.

Happy New Year, and thank you to the DEV community for giving me a reason to put the pieces together. 💚
