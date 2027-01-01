#!/usr/bin/env node
/**
 * Zero-dependency Creator Platform Fee Benchmark CLI (2027)
 * Usage: node bin/fee-calc.mjs --revenue 2000 --price 29
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const platforms = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../data/platforms.json'), 'utf8')
)

function parseArg(flag, fallback) {
  const idx = process.argv.indexOf(flag)
  if (idx !== -1 && process.argv[idx + 1]) {
    const val = Number(process.argv[idx + 1])
    if (Number.isFinite(val) && val > 0) return val
  }
  return fallback
}

if (process.argv.includes('--help') || process.argv.includes('-h')) {
  console.log(`
Creator Platform Fee Benchmark CLI (2027)

Usage:
  node bin/fee-calc.mjs [--revenue <monthlyUSD>] [--price <avgOrderUSD>] [--json]

Examples:
  node bin/fee-calc.mjs --revenue 2000 --price 29
  node bin/fee-calc.mjs --revenue 5000 --price 49 --json

Interactive web receipt & pricing planner:
  https://biostore.cc/tools/platform-fee-receipt
  https://biostore.cc/tools/digital-product-pricing-calculator
`)
  process.exit(0)
}

const monthlyRevenue = parseArg('--revenue', 2000)
const avgOrderPrice = parseArg('--price', 29)
const monthlyOrders = Math.max(1, Math.round(monthlyRevenue / avgOrderPrice))
const annualGross = monthlyRevenue * 12

const rows = platforms.map((p) => {
  const monthlySub = p.monthlyFixedUsd
  const monthlyPlatformCut = monthlyRevenue * p.platformPercent + monthlyOrders * p.perOrderFixedUsd
  const annualPlatformCost = (monthlySub + monthlyPlatformCut) * 12
  const annualNetBeforeCard = Math.max(0, annualGross - annualPlatformCost)
  return {
    platform: p.name,
    requiresLocalStripe: p.requiresLocalStripe ? 'Yes' : 'No',
    annualPlatformTaxUsd: Math.round(annualPlatformCost),
    annualNetBeforeCardUsd: Math.round(annualNetBeforeCard),
  }
})

rows.sort((a, b) => a.annualPlatformTaxUsd - b.annualPlatformTaxUsd)

if (process.argv.includes('--json')) {
  console.log(
    JSON.stringify({ monthlyRevenue, avgOrderPrice, monthlyOrders, annualGross, results: rows }, null, 2)
  )
  process.exit(0)
}

console.log(`\n2027 Creator Platform Fee Comparison — $${monthlyRevenue.toLocaleString('en-US')}/mo ($${annualGross.toLocaleString('en-US')}/yr, ~${monthlyOrders} orders/mo @ $${avgOrderPrice})\n`)
console.log(
  'Platform'.padEnd(28) +
    'Local Stripe?'.padEnd(16) +
    'Annual Platform Cost'.padStart(22) +
    'Annual Net (Pre-Card)'.padStart(24)
)
console.log('-'.repeat(90))
for (const r of rows) {
  console.log(
    r.platform.padEnd(28) +
      r.requiresLocalStripe.padEnd(16) +
      (`$${r.annualPlatformTaxUsd.toLocaleString('en-US')}/yr`).padStart(22) +
      (`$${r.annualNetBeforeCardUsd.toLocaleString('en-US')}/yr`).padStart(24)
  )
}
console.log(`\nGenerate a shareable receipt online: https://biostore.cc/tools/platform-fee-receipt`)
console.log(`20-country payout guides without Stripe: https://biostore.cc/sell-without-stripe\n`)
