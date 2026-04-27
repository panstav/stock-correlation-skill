# stock-correlation

A Node.js tool that calculates **Pearson correlation coefficients** between a base stock and one or more comparison stocks over the last 30 trading days. Can be used as a standalone CLI, imported as a library, or wired up as an AI agent skill.

## How it works

1. Fetches the last 90 calendar days of daily closing prices from Yahoo Finance for each symbol (ensuring at least 30 trading days).
2. Finds the common trading dates between the base stock and each comparison stock.
3. Takes the most recent 30 common dates and computes the Pearson correlation coefficient (range: −1 to 1).
4. Returns a summary highlighting stocks with a correlation above 0.5.

## CLI Usage

Run directly from the repo root:

```bash
node .gemini/skills/stock-correlation/cli.js <baseSymbol> <compareSymbol1> [compareSymbol2 ...]
```

### Example

```bash
node .gemini/skills/stock-correlation/cli.js INTC NFLX AAPL TSLA
```

**Output:**

```
Comparing INTC with: NFLX, AAPL, TSLA

Correlation results (0-1):
---------------------------
NFLX      : 0.8312
AAPL      : 0.6745
TSLA      : 0.2109
```

## Agent Skill Usage

When wired up as an AI agent skill (e.g. via a `SKILL.md` descriptor), the agent can invoke this tool when asked to compare stock correlations. It fetches live data and returns correlation scores along with a summary of highly correlated stocks (> 0.5).

## API

### `compareCorrelations(baseSymbol, otherSymbols)` *(default export)*

| Parameter | Type | Description |
|---|---|---|
| `baseSymbol` | `string` | Ticker symbol for the base stock (e.g. `"AAPL"`) |
| `otherSymbols` | `string[]` | Array of ticker symbols to compare against |

**Returns:** `Promise<{ [symbol: string]: number | null }>` — correlation value per symbol, or `null` on fetch error.

### `calculateCorrelation(x, y)`

Pure function. Computes the Pearson correlation coefficient between two equal-length numeric arrays. Throws if lengths differ.

### `fetchHistoricalData(symbol)`

Fetches 90 days of daily closing prices from Yahoo Finance.  
**Returns:** `Promise<Map<string, number>>` — ISO date string → closing price.

## Development

```bash
npm install
npm test
```

Tests use Jest with ESM support via `--experimental-vm-modules`. Yahoo Finance calls are mocked in all tests — no network access required.

## Dependencies

| Package | Role |
|---|---|
| [`yahoo-finance2`](https://github.com/gadicc/node-yahoo-finance2) | Fetches historical OHLCV data |
| [`jest`](https://jestjs.io/) | Test runner (dev) |
