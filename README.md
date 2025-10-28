
# Currency Converter.

This is a React + TypeScript implementation of the currency converter.

### Features
- Fetches rates from `https://api.exchangerate-api.com/v4/latest/GBP`
- Fetches currency full names from `https://openexchangerates.org/api/currencies.json`
- Convert button shows result and starts a 10-second countdown; result disappears when timer expires
- Unit tests with Jest + React Testing Library

### Quick start

1. Install dependencies:
```
npm install
```

2. Run dev server:
```
npm run dev
```

3. Run tests:
```
npm test
```

### Notes & Decisions
- The countdown is 10 seconds (00:10) by default for testing; this can be configured in `App.tsx` where `Timer` is used.
- Flags are requested from FlagCDN using the first two letters of the currency code. If not present, images hide gracefully.
