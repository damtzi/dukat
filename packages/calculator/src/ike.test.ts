import { assert, describe, it } from "@effect/vitest";
import { Effect, Schema } from "effect";
import { GrowthInput } from "./growth.ts";
import { inIke } from "./ike.ts";
import { taxRulesFor } from "./tax-rules.ts";

const calculate = Effect.fnUntraced(function* (amount: number, yearlyRate: number) {
	const input = yield* Schema.decodeEffect(GrowthInput)({
		amount,
		product: { kind: "deposit", yearlyRate, term: 12, capitalization: "endOfTerm" },
		period: 12
	});
	return yield* inIke(input, yield* taxRulesFor(2027));
});

// Numbers like I1 refer to the worked examples in docs/tax-rules/belka-ike-ikze.md.
describe("inIke", () => {
	it.effect.each([
		{ name: "I1: an exact amount", rate: 0.06, balance: 10_600, base: 600, tax: 114 },
		{ name: "I2: the base rounds down", rate: 0.061249, balance: 10_612.49, base: 612, tax: 116 },
		{ name: "I3: a gain too small to tax", rate: 0.000249, balance: 10_002.49, base: 2, tax: 0 },
		{ name: "I4: 50 grosze round up", rate: 0.00025, balance: 10_002.5, base: 3, tax: 1 }
	])("$name", ({ rate, balance, base, tax }) =>
		Effect.gen(function* () {
			const { early, qualifying } = yield* calculate(10_000, rate);
			assert.deepStrictEqual(early, { taxableBase: base, tax, payout: balance - tax });
			assert.deepStrictEqual(qualifying, { taxableBase: 0, tax: 0, payout: balance });
		})
	);

	it.effect("accepts the yearly limit and rejects 1 grosz more", () =>
		Effect.gen(function* () {
			yield* calculate(30_099, 0.04);
			const error = yield* Effect.flip(calculate(30_099.01, 0.04));
			assert(error._tag === "OverYearlyLimit");
			assert.strictEqual(error.wrapper, "IKE");
			assert.strictEqual(error.limit, 30_099);
		})
	);
});
