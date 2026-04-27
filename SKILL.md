---
name: stock-correlation
description: Use this skill to calculate Pearson correlation coefficients between a base stock and comparison stocks over the last 30 days.
---

# Stock Correlation Task
Fetch closing prices of the last 30 days for a base stock and several comparison stocks, then provide the 0-1 correlation results.

## Requirements
- Fetch last 30 daily candle closing prices.
- Calculate Pearson correlation (0-1).
- Base stock and comparison stocks must be clearly identified.
- Your summary should include a list of all the stocks that have a correlation of above 0.5 with the base stock.

## Usage
Run the CLI tool by providing a base symbol followed by comparison symbols:

```bash
node .gemini/skills/stock-correlation/cli.js <baseSymbol> <compareSymbol1> <compareSymbol2> ...
```

### Example
```bash
node .gemini/skills/stock-correlation/cli.js INTC NFLX AAPL TSLA
```

## Technical Details
- **Library**: `yahoo-finance2` (v3+)
- **Method**: Calculates Pearson correlation coefficient on the last 30 daily closing prices.
- **Note**: The tool uses `historical()` which internally maps to `chart()` due to Yahoo Finance API changes.
