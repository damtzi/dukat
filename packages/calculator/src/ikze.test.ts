import { assert, describe, it } from "@effect/vitest";
import { Effect, Schema } from "effect";
import { GrowthInput } from "./growth.ts";
import { inIkze, type TaxBracket } from "./ikze.ts";
import { taxRulesFor } from "./tax-rules.ts";

const calculate = Effect.fnUntraced(function* (
	amount: number,
	yearlyRate: number,
	taxBracket: TaxBracket
) {
	const input = yield* Schema.decodeEffect(GrowthInput)({
		amount,
		product: { kind: "deposit", yearlyRate, term: 12, capitalization: "endOfTerm" },
		period: 12
	});
	return yield* inIkze({ ...input, taxBracket }, yield* taxRulesFor(2027));
});

// Numbers like Z1 refer to the worked examples in docs/tax-rules/belka-ike-ikze.md.
describe("inIkze", () => {
	it.effect.each([
		{ name: "Z1: an exact amount", rate: 0.06, base: 10_600, tax: 1060, payout: 9540 },
		{ name: "Z2: the base rounds down", rate: 0.061249, base: 10_612, tax: 1061, payout: 9551.49 },
		{ name: "Z3: base and tax round up", rate: 0.06145, base: 10_615, tax: 1062, payout: 9552.5 }
	])("qualifying withdrawal, $name", ({ rate, base, tax, payout }) =>
		Effect.gen(function* () {
			const { qualifying } = yield* calculate(10_000, rate, 0.12);
			assert.deepStrictEqual(qualifying, { taxableBase: base, tax, payout });
		})
	);

	it.effect.each([
		{ name: "Z4: 12%", bracket: 0.12, tax: 1272, payout: 9328, relief: 1200 },
		{ name: "Z8: 32%", bracket: 0.32, tax: 3392, payout: 7208, relief: 3200 }
	] as const)(
		"early withdrawal taxes the whole amount, $name",
		({ bracket, tax, payout, relief }) =>
			Effect.gen(function* () {
				const { early, taxRelief } = yield* calculate(10_000, 0.06, bracket);
				assert.deepStrictEqual(early, { taxableBase: 10_600, tax, payout });
				assert.strictEqual(taxRelief, relief);
			})
	);

	it.effect("Z12: accepts the yearly limit and rejects 1 grosz more", () =>
		Effect.gen(function* () {
			const { taxRelief } = yield* calculate(12_039.6, 0.06, 0.12);
			assert.strictEqual(taxRelief, 1445);
			const error = yield* Effect.flip(calculate(12_039.61, 0.06, 0.12));
			assert(error._tag === "OverYearlyLimit");
			assert.strictEqual(error.wrapper, "IKZE");
			assert.strictEqual(error.limit, 12_039.6);
		})
	);
});
