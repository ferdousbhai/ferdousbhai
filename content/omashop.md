---
title: Omashop
seo_title: Omashop · Native Linux, Omarchy & macOS shopping app
description: 100 third-party tested animal-free picks from upgraded.living, screenshot visual search across Shopify stores, price-drop and delivery alerts, and native Shop checkout on Omarchy and macOS.
---

# Omashop

A fast desktop shopping app and JSON CLI for [Omarchy](/omarchy), Arch Linux and [Apple Silicon macOS](/mac). Opens immediately from local cache into 100 third-party tested, 100% animal-free picks from [Upgraded Living](https://upgraded.living), searches millions of Shopify merchants by text, pasted image or screen snip, watches prices and deliveries, and checks out through Shop.

![Omashop: responsive visual gallery of vetted animal-free picks, studio detail inspector, and live Shopify Global Catalog search](/img/work/omashop-app.webp)

## Install

On [Omarchy](/omarchy) and Arch Linux (`x86_64` and `aarch64`):

{install:omashop}

On [Apple Silicon macOS](/mac) (macOS 15+, no `sudo`):

{install-macos:omashop}

Installs `Omashop.app` (native Metal) and the `omashop` CLI on macOS, or the Vulkan app and CLI on Linux (both SHA-256 verified). Pass `-s -- --with-skill` to register the coding-agent skill, or `-s -- --user` on Linux to install under `~/.local` without `sudo`.

## Gallery, visual search and alerts

- **Curated gallery (`Ctrl+1`)**: responsive 2 to 5 column photo grid across 100 animal-free, third-party tested picks with live Shopify prices, lab verdicts, overpriced traps avoided, and a studio inspector.
- **Stacks (`Ctrl+2`)**: multi-item protocols with live totals and savings vs overpriced equivalents.
- **Search All + Visual Search (`Ctrl+3`, `Ctrl+I`, `Ctrl+Shift+S`)**: live search across Shopify Global Catalog via `upgraded.living/api/v1/search` with max-price, region/currency, Animal-Free filtering, `Find Similar`, clipboard image paste (`Ctrl+I`), screen region snip (`Ctrl+Shift+S`), and live size/option switching via `shop catalog get`.
- **Watchlist and delivery alerts (`Ctrl+D`, `Ctrl+L`)**: track any curated or global product locally for price drops, target prices and restocks, plus desktop notifications when Shop orders ship or deliver (optional 15-minute timer via `omashop alerts enable`).
- **Native Shop checkout and orders (`Ctrl+4`, `Ctrl+B`)**: connect your Shop account in-app via the official `shop` CLI for saved addresses, active shipment tracking, per-merchant bags and native checkout, with direct browser checkout one click away.

Written in pure Blood with Vulkan (`pkg/ui` + `wgpu-native`) on Linux and native Metal on macOS, following your live dark or light theme.

## For agents

```sh
omashop picks --category sleep --json
omashop stacks --json
omashop search "titanium kettle" --max-price 15000 --json
omashop search --image clipboard --json
omashop watch add bedjet-3-climate-system --target 42000
omashop alerts check --notify --json
omashop orders --activity active --json
omashop account --json
omashop open bedjet-3-climate-system
```

Coding-agent skill registration is built in (`omashop skill install`, or `--with-skill` on the installer).

## Links

- [Shipping a native Vulkan and Metal desktop app in Blood 0.0.22](/blog/shipping-a-native-desktop-app-in-blood)
- [Source and releases](https://github.com/ferdousbhai/omashop), MIT
- [Mac apps](/mac) and [Omarchy apps](/omarchy)
