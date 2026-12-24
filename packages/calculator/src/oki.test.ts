import { assert, describe, it } from "@effect/vitest";
import { BigDecimal, Effect, Schema } from "effect";
import { GrowthInput } from "./growth.ts";
import { withoutWrapper } from "./no-wrapper.ts";
import { inOki, okiTax } from "./oki.ts";
import { taxRulesFor } from "./tax-rules.ts";

const decode = Schema.decodeEffect(GrowthInput);

const savings = {
	kind: "savingsAccount",
	yearlyRate: 0.04,
	term: 12,
	capitalization: "endOfTerm"
} as const;

// Numbers refer to the worked examples in docs/tax-rules/oki.md.
describe("okiTax", () => {
	it.effect.each([
		{ name: "1: below the allowance", sum: 7_300_000, days: 365, base: 0, tax: 0 },
		{ name: "2: at the allowance", sum: 9_125_000, days: 365, base: 0, tax: 0 },
		{ name: "just above the allowance", sum: 9_146_535, days: 365, base: 59, tax: 1 },
		{ name: "3: above the allowance", sum: 36_500_000, days: 365, base: 75_000, tax: 638 },
		{ name: "4: interest in June", sum: 14_711_000, days: 365, base: 15_304, tax: 130 },
		{ name: "5: opened 1 October", sum: 9_200_000, days: 92, base: 75_000, tax: 638 },
		{ name: "6: empty until 1 October", sum: 9_200_000, days: 365, base: 205, tax: 2 }
	])("$name", ({ sum, days, base, tax }) =>
		Effect.gen(function* () {
			const rules = yield* taxRulesFor(2027);
			const result = okiTax(BigDecimal.fromNumberUnsafe(sum), days, rules);
			assert.strictEqual(result.taxableBase, base);
			assert.strictEqual(result.tax, tax);
		})
	);
});

describe("inOki", () => {
	it.effect("leaves small savings untaxed", () =>
		Effect.gen(function* () {
			const input = yield* decode({ amount: 1000, product: savings, period: 12 });
			const result = inOki(input, yield* taxRulesFor(2027));
			assert.strictEqual(result.tax, 0);
			assert.strictEqual(result.payout, 1040);
		})
	);

	it.effect("taxes each calendar year, and marks later rates as estimates", () =>
		Effect.gen(function* () {
			const input = yield* decode({ amount: 50_000, product: savings, period: 18 });
			const result = inOki(input, yield* taxRulesFor(2027));
			assert.deepStrictEqual(result.years, [
				{
					year: 2027,
					rateIsEstimated: false,
					averageBalance: 50_000,
					taxableBase: 25_000,
					tax: 213
				},
				{
					year: 2028,
					rateIsEstimated: true,
					averageBalance: 52_000,
					taxableBase: 27_000,
					tax: 230
				}
			]);
			// 50,000 + 2,000 + half a year of interest on 52,000, less 443 tax.
			assert.strictEqual(result.payout, 52_597);
		})
	);

	it.effect("counts interest in the balance from the month after it is earned", () =>
		Effect.gen(function* () {
			const input = yield* decode({
				amount: 40_000,
				product: { ...savings, yearlyRate: 0.03, term: 6 },
				period: 12
			});
			const result = inOki(input, yield* taxRulesFor(2027));
			// (181 days × 40,000 + 184 days × 40,600) ÷ 365
			assert.strictEqual(result.years[0]?.averageBalance, 40_302.47);
		})
	);

	it.effect("costs more than Belka on a large amount at a low rate", () =>
		Effect.gen(function* () {
			const rules = yield* taxRulesFor(2027);
			const input = yield* decode({ amount: 1_000_000, product: savings, period: 12 });
			assert.strictEqual(withoutWrapper(input, rules).tax, 7600);
			assert.strictEqual(inOki(input, rules).tax, 8288);
		})
	);
});
