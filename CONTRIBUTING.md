# Contributing to Awesome Sell Without Stripe

Contributions that keep this 2027 global creator payout reference accurate are very welcome!

## How to Contribute

1. **Add or update a country** in `data/countries.json` (include accurate local Stripe availability and verified USD payout rails such as Wise ACH, Payoneer ACH, or SWIFT).
2. **Update platform pricing** in `data/platforms.json` when a platform updates its public pricing page (please include the official pricing URL in your PR description).
3. Run `node bin/fee-calc.mjs --revenue 2000 --price 29` to confirm the CLI runs cleanly with valid JSON.
4. Open a pull request with a brief summary of your verified changes.
