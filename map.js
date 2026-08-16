const exchangeRates = new Map([
  ["USD", 41.5],
  ["EUR", 45.2],
  ["GBP", 52.8],
  ["PLN", 10.4],
]);

exchangeRates.set("PLN", 10.4);
exchangeRates.set("CHF", 47.1);

const wasDeleted = exchangeRates.delete("CHF");

for (const [currency, rate] of exchangeRates) {
  console.log(`${currency}: ${rate}`);
}
