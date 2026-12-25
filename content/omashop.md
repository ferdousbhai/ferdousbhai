---
title: Omashop
seo_title: Omashop · Native Linux & Omarchy shopping app in Blood + Vulkan
description: Native Omarchy shopping app in pure Blood and Vulkan: 100 vetted animal-free picks from upgraded.living, live Shopify Global Catalog search, and Shop checkout and orders.
---

# Omashop

Native shopping app and CLI for Omarchy written in pure Blood and Vulkan (`pkg/ui` + `wgpu-native`). Follows your live Omarchy theme (dark and light) and Hyprland corner rounding, opens immediately from local cache on 100 vetted, third-party tested, 100% animal-free picks from [Upgraded Living](https://upgraded.living), and lets you search millions of Shopify merchants live.

![Omashop: curated animal-free ledger, detail inspector with product photos, and live Shopify Global Catalog search](/img/work/omashop-app.webp)

## Install

{install:omashop}

Omarchy and Arch Linux (`x86_64` and `aarch64` prebuilt binaries, SHA-256 verified; installs Shopify's official `@shopify/shop` CLI automatically if missing). Pass `--with-skill` to also register the coding-agent skill, or `--user` to install under `~/.local` without `sudo`. Launches as `omashop` or from the Omarchy app launcher.

## Curated index + global search

- **Curated (`Ctrl+1`)**: 100 animal-free, third-party tested picks across 10 categories with live Shopify prices, assay verdicts, overpriced traps avoided, and cached product thumbnails.
- **Stacks (`Ctrl+2`)**: Multi-item protocols with live totals and savings vs overpriced equivalents.
- **Search All (`Ctrl+3`)**: Live search across Shopify Global Catalog via `upgraded.living/api/v1/search` with max-price, region/currency, Animal-Free filtering, multi-modal similarity (`Find Similar`), and live size/option switching via `shop catalog get`.
- **Native Shop checkout & orders (`Ctrl+4`, `Ctrl+B`)**: Connect your Shop account right in-app via the official `shop` CLI for saved addresses, active shipment tracking, per-merchant bags, and native checkout confirmation, with verbatim browser checkout one click away.

## For agents

```sh
omashop picks --category sleep --json
omashop stacks --json
omashop search "titanium kettle" --max-price 15000 --json
omashop orders --activity active --json
omashop account --json
omashop open bedjet-3-climate-system
```

Coding-agent skill registration is built in (`omashop skill install`, or `--with-skill` on the installer).

## Open source

[Source and releases](https://github.com/ferdousbhai/omashop), MIT.

See [all Omarchy apps](/omarchy).
