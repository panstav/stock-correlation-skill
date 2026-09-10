import YahooFinance from "yahoo-finance2";

const yahooFinance = new YahooFinance();

/**
 * Calculates the Pearson correlation coefficient between two arrays of numbers.
 * @param {number[]} x
 * @param {number[]} y
 * @returns {number}
 */
export function calculateCorrelation(x, y) {
	if (x.length !== y.length) {
		throw new Error("Arrays must have the same length");
	}

	const n = x.length;
	if (n === 0) return 0;

	const meanX = x.reduce((a, b) => a + b, 0) / n;
	const meanY = y.reduce((a, b) => a + b, 0) / n;

	let num = 0;
	let denX = 0;
	let denY = 0;

	for (let i = 0; i < n; i++) {
		const diffX = x[i] - meanX;
		const diffY = y[i] - meanY;
		num += diffX * diffY;
		denX += diffX * diffX;
		denY += diffY * diffY;
	}

	const den = Math.sqrt(denX * denY);
	if (den === 0) return 0;

	return num / den;
}

/**
 * Fetches historical closing prices for a given symbol.
 * @param {string} symbol
 * @returns {Promise<Map<string, number>>} Map of ISO date string to closing price
 */
export async function fetchHistoricalData(symbol) {
	const endDate = new Date();
	const startDate = new Date();
	startDate.setDate(endDate.getDate() - 90); // 90 days to ensure we get at least 30 trading days

	const queryOptions = {
		period1: startDate,
		period2: endDate,
		interval: "1d",
	};

	try {
		const result = await yahooFinance.chart(symbol, queryOptions);
		const dataMap = new Map();
		const quotes = result.quotes ?? [];
		
		quotes.forEach(day => {
			if (day.close !== null && day.close !== undefined && day.date) {
				const dateStr = new Date(day.date).toISOString().split("T")[0];
				dataMap.set(dateStr, day.close);
			}
		});
		
		return dataMap;
	} catch (error) {
		console.error(`Error fetching data for ${symbol}:`, error.message);
		throw error;
	}
}

/**
 * Compares a base stock against several others and returns correlations.
 * @param {string} baseSymbol
 * @param {string[]} otherSymbols
 * @returns {Promise<Object>}
 */
async function compareCorrelations(baseSymbol, otherSymbols) {
	const baseData = await fetchHistoricalData(baseSymbol);
	const results = {};

	for (const symbol of otherSymbols) {
		try {
			const otherData = await fetchHistoricalData(symbol);
			
			// Find common dates and take the last 30
			const commonDates = [...baseData.keys()]
				.filter(date => otherData.has(date))
				.sort()
				.slice(-30);

			if (commonDates.length === 0) {
				results[symbol] = null;
				continue;
			}

			if (commonDates.length < 30) {
				console.warn(`Warning: Only found ${commonDates.length} common trading days for ${baseSymbol} and ${symbol}`);
			}

			const basePrices = commonDates.map(date => baseData.get(date));
			const otherPrices = commonDates.map(date => otherData.get(date));

			results[symbol] = calculateCorrelation(basePrices, otherPrices);
		} catch (error) {
			results[symbol] = null;
		}
	}

	return results;
}

export default compareCorrelations;
