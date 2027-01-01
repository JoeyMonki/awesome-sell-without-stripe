# Awesome Sell Without Stripe (2027) 🌍💸

> A curated open-source reference, **20-country payout rail matrix**, and **zero-dependency CLI fee calculator** for indie creators, developers, and digital educators selling globally without a local Stripe account.

[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](./LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-18%2B-green.svg)](#cli-fee-benchmark)
[![Interactive Web Tools](https://img.shields.io/badge/Live%20Fee%20Receipt-biostore.cc-FF6B35.svg)](https://biostore.cc/tools/platform-fee-receipt)

Over **70% of digital creators worldwide** live in countries where opening a local Stripe account is unsupported, invite-only, or restricted for solo sellers. This repository maintains up-to-date **2027 platform fee benchmarks**, **Wise / Payoneer / SWIFT payout rails**, and **March 31, 2027 Lemon Squeezy sunset migration notes**.

---

## Contents

- [2027 Creator Store Fee Benchmark](#2027-creator-store-fee-benchmark)
- [20 Non-Stripe & Restricted Countries Payout Matrix](#20-non-stripe--restricted-countries-payout-matrix)
- [Lemon Squeezy Shutdown (March 31, 2027) Migration Checklist](#lemon-squeezy-shutdown-march-31-2027-migration-checklist)
- [CLI Fee Benchmark](#cli-fee-benchmark)
- [Free Interactive Web Calculators](#free-interactive-web-calculators)
- [Machine-Readable JSON Datasets](#machine-readable-json-datasets)
- [Contributing](#contributing)

---

## 2027 Creator Store Fee Benchmark

Comparison of **platform fees before standard card processing** at **$2,000/month ($24,000/year, ~69 orders/mo @ $29)**:

| Platform | Subscription | Platform Cut | Local Stripe Required? | Est. Annual Platform Cost @ $2k/mo | Deep Comparison |
| :--- | :--- | :--- | :---: | :---: | :--- |
| **[BioStore Pro](https://biostore.cc/pricing)** | **$9/mo** ($54/yr annual) | **0%** | **No** (Wise / Payoneer / SWIFT) | **$54 – $108 / yr** | [Pricing](https://biostore.cc/pricing) |
| **Stan Store** | $29/mo Creator ($99 Pro) | 0% | Yes (Stripe / PayPal) | $348 / yr | [BioStore vs Stan Store](https://biostore.cc/vs/stan-store) |
| **Pillar.io** | $29/mo | 0% | Yes (Stripe) | $348 / yr | [BioStore vs Pillar](https://biostore.cc/vs/pillar) |
| **Payhip (Free / Pro)** | $0 Free / $99 Pro | 5% Free / 0% Pro | Yes (Stripe / PayPal) | $1,188 – $1,200 / yr | [BioStore vs Payhip](https://biostore.cc/vs/payhip) |
| **Podia (Mover / Shaker)** | $39 Mover / $89 Shaker | 5% Mover / 0% Shaker | Yes (Stripe / PayPal) | $1,068 – $1,668 / yr | [BioStore vs Podia](https://biostore.cc/vs/podia) |
| **Beacons.ai (Free)** | $0 Free ($30 Store Pro) | 9% Free | Yes (Stripe / PayPal) | $2,160 / yr (Free) | [BioStore vs Beacons](https://biostore.cc/vs/beacons) |
| **Gumroad (Direct)** | $0 | 10% + $0.50/sale | No (select payout countries) | $2,814 / yr | [BioStore vs Gumroad](https://biostore.cc/vs/gumroad) |
| **Linktree (Free/Starter)** | $0 – $5/mo | 12% | Yes (Stripe / PayPal / Square) | $2,880 / yr | [BioStore vs Linktree](https://biostore.cc/vs/linktree) |

> Need exact math for your ticket size and monthly sales? Run the [CLI tool below](#cli-fee-benchmark) or open the live [Creator Platform Tax Receipt](https://biostore.cc/tools/platform-fee-receipt).

---

## 20 Non-Stripe & Restricted Countries Payout Matrix

Full hub: **[Sell Digital Products Without Stripe (2027 Hub)](https://biostore.cc/sell-without-stripe)** · Step-by-step setup: **[Withdraw via Wise, Payoneer & SWIFT](https://biostore.cc/help/withdraw-earnings-without-stripe-wise-payoneer)**

| Country / Market | Region | Local Stripe Status (2027) | Recommended USD Payout Rails | Local Playbook |
| :--- | :--- | :--- | :--- | :--- |
| China | East Asia | Not supported natively | Payoneer USD (ACH), Wise USD (ACH), SWIFT | [2027 Guide](https://biostore.cc/sell-without-stripe/china) |
| India | South Asia | Invite-only / strict onboarding | Wise USD (ACH), Payoneer USD (ACH), SWIFT | [2027 Guide](https://biostore.cc/sell-without-stripe/india) |
| Taiwan | East Asia | Not supported natively | SWIFT Wire, Payoneer USD (ACH), Wise USD | [2027 Guide](https://biostore.cc/sell-without-stripe/taiwan) |
| Pakistan | South Asia | Not supported | Payoneer USD (ACH), Wise USD (ACH), SWIFT | [2027 Guide](https://biostore.cc/sell-without-stripe/pakistan) |
| Bangladesh | South Asia | Not supported | Payoneer USD (ACH), SWIFT Wire | [2027 Guide](https://biostore.cc/sell-without-stripe/bangladesh) |
| Philippines | Southeast Asia | Not supported natively | Wise USD (ACH), Payoneer USD (ACH), SWIFT | [2027 Guide](https://biostore.cc/sell-without-stripe/philippines) |
| Indonesia | Southeast Asia | Invite-only / limited | Wise USD (ACH), Payoneer USD (ACH), SWIFT | [2027 Guide](https://biostore.cc/sell-without-stripe/indonesia) |
| Vietnam | Southeast Asia | Not supported | Payoneer USD (ACH), Wise USD (ACH), SWIFT | [2027 Guide](https://biostore.cc/sell-without-stripe/vietnam) |
| Malaysia | Southeast Asia | Supported (strict individual KYC) | Wise USD (ACH), Payoneer USD (ACH), SWIFT | [2027 Guide](https://biostore.cc/sell-without-stripe/malaysia) |
| Nigeria | Africa | Not supported | Payoneer USD (ACH), Wise USD (ACH), SWIFT | [2027 Guide](https://biostore.cc/sell-without-stripe/nigeria) |
| Egypt | MENA | Not supported | Payoneer USD (ACH), SWIFT Wire | [2027 Guide](https://biostore.cc/sell-without-stripe/egypt) |
| Saudi Arabia | MENA | Not supported natively | SWIFT Wire, Payoneer USD (ACH), Wise USD | [2027 Guide](https://biostore.cc/sell-without-stripe/saudi-arabia) |
| Turkey | MENA / Europe | Not supported | Payoneer USD (ACH), Wise USD (ACH), SWIFT | [2027 Guide](https://biostore.cc/sell-without-stripe/turkey) |
| South Africa | Africa | Not supported | Wise USD (ACH), Payoneer USD (ACH), SWIFT | [2027 Guide](https://biostore.cc/sell-without-stripe/south-africa) |
| Kenya | Africa | Not supported | Payoneer USD (ACH), Wise USD (ACH), SWIFT | [2027 Guide](https://biostore.cc/sell-without-stripe/kenya) |
| Morocco | MENA | Not supported | Payoneer USD (ACH), SWIFT Wire | [2027 Guide](https://biostore.cc/sell-without-stripe/morocco) |
| Brazil | Latin America | Local BRL focus / FX friction | Wise USD (ACH), Payoneer USD (ACH), SWIFT | [2027 Guide](https://biostore.cc/sell-without-stripe/brazil) |
| Argentina | Latin America | Not supported | Payoneer USD (ACH), Wise USD (ACH), SWIFT | [2027 Guide](https://biostore.cc/sell-without-stripe/argentina) |
| Colombia | Latin America | Not supported | Wise USD (ACH), Payoneer USD (ACH), SWIFT | [2027 Guide](https://biostore.cc/sell-without-stripe/colombia) |
| Ukraine | Eastern Europe | Not supported | Payoneer USD (ACH), Wise USD (ACH), SWIFT | [2027 Guide](https://biostore.cc/sell-without-stripe/ukraine) |

---

## Lemon Squeezy Shutdown (March 31, 2027) Migration Checklist

Lemon Squeezy stops processing payments on **March 31, 2027**. If you sell templates, code starter kits, ebooks, or n8n/AI workflows through Lemon Squeezy:

1. Export your active ZIP/PDF digital files and customer CSV list.
2. Avoid doubling your platform cut by migrating blindly into 10% marketplaces.
3. Audit exact replacement fees across [BioStore vs Lemon Squeezy](https://biostore.cc/vs/lemon-squeezy) or follow the [15-Minute Zero-Downtime Migration Guide](https://biostore.cc/blog/lemon-squeezy-shutdown-migration-guide-2027).
4. Replace high-traffic links first: YouTube video descriptions, GitHub READMEs, social bio links, and automated welcome emails.

---

## CLI Fee Benchmark

Zero dependencies — requires Node.js 18+:

```bash
git clone https://github.com/JoeyMonki/awesome-sell-without-stripe.git
cd awesome-sell-without-stripe

# Compare 11 creator store plans at $2,000/mo ($29 avg order)
node bin/fee-calc.mjs --revenue 2000 --price 29

# Output machine-readable JSON for spreadsheets or scripts
node bin/fee-calc.mjs --revenue 5000 --price 49 --json
```

---

## Free Interactive Web Calculators

All free, zero login required, available in 10 languages:

- **[Creator Platform Tax Receipt](https://biostore.cc/tools/platform-fee-receipt)** — Generate an itemized 12-month fee receipt comparing Gumroad, Stan Store, Payhip, Podia, Beacons, Linktree, Pillar, Lemon Squeezy, and BioStore.
- **[Digital Product Pricing & Launch Revenue Planner](https://biostore.cc/tools/digital-product-pricing-calculator)** — Reverse-engineer your monthly USD goal into daily sales targets, required bio clicks, and a 3-tier product ladder.
- **[Creator Fee Calculator](https://biostore.cc/tools/creator-fee-calculator)** — Side-by-side slider calculator for net creator take-home pay.

---

## Machine-Readable JSON Datasets

- [`data/platforms.json`](./data/platforms.json) — 2027 fixed monthly subscription fees, percentage cuts, per-order fixed fees, local Stripe requirements, and payout rails across 11 plans.
- [`data/countries.json`](./data/countries.json) — 20 non-Stripe and restricted creator markets with local Stripe status and recommended USD withdrawal rails.

---

## Contributing

Pull requests adding new countries, verified 2027 fee changes, or payout rail notes are welcome! Please see [CONTRIBUTING.md](./CONTRIBUTING.md).

## License

MIT — see [LICENSE](./LICENSE).
