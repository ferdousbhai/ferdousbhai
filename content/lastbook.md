---
title: Lastbook
description: Offline survival library for Omarchy: manuals, videos, encyclopedias and a world map, searchable by you and your agents.
---

# Lastbook

Offline survival manuals, videos, encyclopedias, urgent-need guides and a world map. After setup it needs no internet; your agents can search it and cite the page.

![Lastbook: finding a cited burn page, then locating the nearest hospital on the offline map](/img/work/lastbook.mp4)

## Install

{install:lastbook}

Omarchy or Arch Linux (`x86_64`, `aarch64`); updates via `omarchy update`. First launch downloads your chosen pack (Small ~8 GB, Medium ~67 GB or All ~388 GB), the world map (~0.6 GB) and any street regions you pick (541 regions, with nearby hospitals, pharmacies and water).

Add [Recall](/recall) for search by meaning; without it, search matches words.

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

Outputs JSON. No bundled LLM; the installer adds the skill (`~/.agents/skills/lastbook`, linked for Claude Code and Codex).

## Open source

[Source and releases](https://github.com/ferdousbhai/lastbook-for-omarchy), MIT. Hard fork of [Lastbook](https://github.com/Immortal-Protocols/lastbook). Map data © OpenStreetMap contributors via Protomaps, place names from GeoNames, encyclopedias from Kiwix.
