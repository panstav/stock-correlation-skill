import compareCorrelations from "./index.js";

const args = process.argv.slice(2);
if (args.length < 2) {
	console.log("Usage: node cli.js <baseSymbol> <otherSymbol1> [otherSymbol2 ...]");
	process.exit(1);
}

const baseSymbol = args[0];
const otherSymbols = args.slice(1);

console.log(`Comparing ${baseSymbol} with: ${otherSymbols.join(", ")}`);

compareCorrelations(baseSymbol, otherSymbols)
	.then((results) => {
		console.log("\nCorrelation results (0-1):");
		console.log("---------------------------");
		for (const [symbol, correlation] of Object.entries(results)) {
			if (correlation === null) {
				console.log(`${symbol.padEnd(10)}: Error fetching data`);
			} else {
				console.log(`${symbol.padEnd(10)}: ${correlation.toFixed(4)}`);
			}
		}
	})
	.catch((error) => {
		console.error("Fatal error:", error.message);
	});
