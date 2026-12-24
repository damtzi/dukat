import { assert, describe, it } from "@effect/vitest";
import { Effect, Schema } from "effect";
import { GrowthInput } from "./growth.ts";
import { withoutWrapper } from "./no-wrapper.ts";
import { taxRulesFor } from "./tax-rules.ts";

const calculate = Effect.fnUntraced(function* (input: typeof GrowthInput.Encoded) {
	return withoutWrapper(yield* Schema.decodeEffect(GrowthInput)(input), yield* taxRulesFor(2027));
});

/** One interest payment of `rate × 1,000`. */
const onePayment = (yearlyRate: number) => ({
	amount: 1000,
	product: { kind: "deposit", yearlyRate, term: 12, capitalization: "endOfTerm" } as const,
	period: 12
});

// Numbers like B1 refer to the worked examples in docs/tax-rules/belka-ike-ikze.md.
describe("withoutWrapper", () => {
	it.effect.each([
		{ name: "B1: an exact amount", rate: 0.6, tax: 114, payout: 1486 },
		{ name: "B2: rounds up, not half up", rate: 0.10001, tax: 19.01, payout: 1081 },
		{ name: "B3: rounds up", rate: 0.12345, tax: 23.46, payout: 1099.99 },
		{ name: "B4: 1 grosz of interest is all tax", rate: 0.00001, tax: 0.01, payout: 1000 },
		{ name: "B5: 6 grosze", rate: 0.00006, tax: 0.02, payout: 1000.04 },
		{ name: "B6: just over a full grosz", rate: 0.00527, tax: 1.01, payout: 1004.26 },
		{ name: "no interest, no tax", rate: 0, tax: 0, payout: 1000 }
	])("$name", ({ rate, tax, payout }) =>
		Effect.gen(function* () {
			const result = yield* calculate(onePayment(rate));
			assert.strictEqual(result.tax, tax);
			assert.strictEqual(result.payout, payout);
		})
	);

	it.effect("B7: takes tax at each payment, so the rest compounds", () =>
		Effect.gen(function* () {
			const result = yield* calculate({
				amount: 10_000,
				product: {
					kind: "savingsAccount",
					yearlyRate: 0.05,
					term: 3,
					capitalization: "monthly"
				},
				period: 3
			});
			assert.deepStrictEqual(result.growth.payments, [
				{ month: 1, interest: 41.67, tax: 7.92, balance: 10_033.75 },
				{ month: 2, interest: 41.81, tax: 7.95, balance: 10_067.61 },
				{ month: 3, interest: 41.95, tax: 7.98, balance: 10_101.58 }
			]);
			assert.strictEqual(result.tax, 23.85);
			assert.strictEqual(result.payout, 10_101.58);
		})
	);
});

describe("taxRulesFor", () => {
	it.effect("fails with the year when it has no rules", () =>
		Effect.gen(function* () {
			const error = yield* Effect.flip(taxRulesFor(2026));
			assert.strictEqual(error._tag, "MissingTaxRules");
			assert.strictEqual(error.year, 2026);
		})
	);
});
