---
title: Omashop
seo_title: Omashop · Native Linux, Omarchy & macOS shopping app in Blood
description: Native shopping app in pure Blood (Vulkan on Linux/Omarchy, Metal on macOS): 100 vetted animal-free picks from upgraded.living, visual clipboard and screenshot search across Shopify Catalog, price-drop and delivery alerts, and Shop checkout.
---

# Omashop

Native shopping app and CLI for Omarchy, Arch Linux, and macOS (Apple Silicon) written in pure Blood with Vulkan (`pkg/ui` + `wgpu-native`) on Linux and native Metal on macOS. Follows your live dark or light theme, opens immediately from local cache into a responsive multi-column photo gallery of 100 third-party tested, 100% animal-free picks from [Upgraded Living](https://upgraded.living), and lets you search millions of Shopify merchants by text, pasted image, or screen snip.

![Omashop: responsive visual gallery of vetted animal-free picks, studio detail inspector, and live Shopify Global Catalog search](/img/work/omashop-app.webp)

## Install

{install:omashop}

Omarchy and Arch Linux (`x86_64` and `aarch64` prebuilt binaries, SHA-256 verified). On macOS 15+ (Apple Silicon), run the same script without `sudo` (`curl -fsSL https://ferdousbhai.com/omashop/install.sh | bash`) to install `Omashop.app` and the `omashop` CLI. Pass `--with-skill` to register the coding-agent skill, or `--user` to install under `~/.local` without `sudo`.

## Visual gallery, visual search, and desktop alerts

- **Curated gallery (`Ctrl+1`)**: Responsive 2 to 5 column photo grid across 100 animal-free, third-party tested picks with live Shopify prices, assay verdicts, overpriced traps avoided, and a studio inspector.
- **Stacks (`Ctrl+2`)**: Multi-item protocols with live totals and savings vs overpriced equivalents.
- **Search All + Visual Search (`Ctrl+3`, `Ctrl+I`, `Ctrl+Shift+S`)**: Live search across Shopify Global Catalog via `upgraded.living/api/v1/search` with max-price, region/currency, Animal-Free filtering, `Find Similar`, clipboard image paste (`Ctrl+I`), screen region snip (`Ctrl+Shift+S`), and live size/option switching via `shop catalog get`.
- **Watchlist & delivery alerts (`Ctrl+D`, `Ctrl+L`)**: Track any curated or global product locally for price drops, target prices, and restocks, plus native desktop notifications when Shop orders ship or deliver (optional 15-minute background timer via `omashop alerts enable`).
- **Native Shop checkout & orders (`Ctrl+4`, `Ctrl+B`)**: Connect your Shop account in-app via the official `shop` CLI for saved addresses, active shipment tracking, per-merchant bags, and native checkout confirmation, with verbatim browser checkout one click away.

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

## Open source

[Source and releases](https://github.com/ferdousbhai/omashop), MIT.

See [all Omarchy apps](/omarchy).
