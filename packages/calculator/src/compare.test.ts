import { assert, describe, it } from "@effect/vitest";
import { Effect, Result } from "effect";
import { compare } from "./compare.ts";

describe("compare", () => {
	it.effect("needs only an amount", () =>
		Effect.gen(function* () {
			const { noWrapper, oki, ike, ikze } = yield* compare({ amount: 1000 });
			const { early: ikeEarly, qualifying: ikeQualifying } = Result.getOrThrow(ike);
			const { early: ikzeEarly, qualifying: ikzeQualifying, taxRelief } = Result.getOrThrow(ikze);
			assert.deepStrictEqual(
				{
					noWrapper: noWrapper.payout,
					oki: oki.payout,
					ikeEarly: ikeEarly.payout,
					ikeQualifying: ikeQualifying.payout,
					ikzeEarly: ikzeEarly.payout,
					ikzeQualifying: ikzeQualifying.payout,
					taxRelief
				},
				{
					noWrapper: 1032.83,
					oki: 1040.74,
					ikeEarly: 1032.74,
					ikeQualifying: 1040.74,
					ikzeEarly: 915.74,
					ikzeQualifying: 936.74,
					taxRelief: 120
				}
			);
		})
	);

	it.effect("keeps the other options when the amount is over a limit", () =>
		Effect.gen(function* () {
			const { noWrapper, oki, ike, ikze } = yield* compare({ amount: 20_000 });
			assert.isAbove(noWrapper.payout, 20_000);
			assert.isAbove(oki.payout, 20_000);
			assert.isTrue(Result.isSuccess(ike));
			assert(Result.isFailure(ikze));
			assert.strictEqual(ikze.failure._tag, "OverYearlyLimit");
		})
	);

	it.effect.each([
		{ name: "no amount", input: {}, tag: "SchemaError" },
		{ name: "an unknown tax bracket", input: { amount: 1, taxBracket: 0.19 }, tag: "SchemaError" },
		{ name: "a year without rules", input: { amount: 1, year: 2028 }, tag: "MissingTaxRules" }
	])("fails for $name", ({ input, tag }) =>
		Effect.gen(function* () {
			const error = yield* Effect.flip(compare(input));
			assert.strictEqual(error._tag, tag);
		})
	);
});
