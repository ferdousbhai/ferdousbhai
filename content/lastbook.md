---
title: Lastbook
seo_title: Lastbook · Offline survival library for Linux & Omarchy
description: Offline survival library for Linux and Arch/Omarchy: manuals, videos, encyclopedias and a world map, with a local assistant and agent CLI.
---

# Lastbook

Offline survival manuals, videos, encyclopedias, urgent-need guides and a world map. After setup it needs no internet; ask it offline with your own local model, or let your agents search it and cite the page.

![Lastbook: finding a cited burn page, then locating the nearest hospital on the offline map](/img/work/lastbook.mp4)

## Install

{install:lastbook}

Omarchy or Arch Linux (`x86_64`, `aarch64`); updates via `omarchy update`. First launch downloads your chosen pack (Small ~8 GB, Medium ~67 GB or All ~388 GB), the world map (~0.6 GB) and any street regions you pick (541 regions, with nearby hospitals, pharmacies and water).

Add [Recall](/recall) for search by meaning; without it, search matches words.

## Offline assistant

No bundled model or runtime. Lastbook uses any local OpenAI-compatible server first (auto-discovers `http://127.0.0.1:9931/v1` and `:8080/v1`, tested with Inkling 2 Mini) and falls back to your default Omarchy agent (`omarchy default agent`) when no local server is running (or matching library pages offline), unlocking the Ask view with clickable page, guide, video and map citations or terminal answers:

```sh
lastbook ask "How many drops of bleach per gallon of clear water?"
```

## In the bar

```sh
omarchy plugin add https://github.com/ferdousbhai/lastbook-for-omarchy.git --enable
```

## For agents

```sh
lastbook search "treat a burn" --read
lastbook read med-443ae5cfaa6ecc68 --pages 37,38
lastbook place "Denpasar" --nearby hospital
lastbook guides
```

Outputs JSON. Coding-agent skill registration is opt-in (`lastbook skill install`, or pass `--with-skill` to the installer; linked for Claude Code and Codex).

## Open source

[Source and releases](https://github.com/ferdousbhai/lastbook-for-omarchy), MIT. Hard fork of [Lastbook](https://github.com/Immortal-Protocols/lastbook). Map data © OpenStreetMap contributors via Protomaps, place names from GeoNames, encyclopedias from Kiwix.

See [all Omarchy apps](/omarchy).
