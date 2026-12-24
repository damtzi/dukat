import { assert, describe, it } from "@effect/vitest";
import { Effect } from "effect";
import { decodeAmount } from "./amount.ts";

describe("decodeAmount", () => {
	it.effect.each([0, 0.01, 0.29, 1000, 1234.56, 100_000_000.01])("accepts %d", (input) =>
		Effect.gen(function* () {
			assert.strictEqual(yield* decodeAmount(input), input);
		})
	);

	it.effect.each([-0.01, 0.001, 1234.567, NaN, Infinity, null, "1000"])("rejects %s", (input) =>
		Effect.gen(function* () {
			const error = yield* Effect.flip(decodeAmount(input));
			assert.strictEqual(error._tag, "SchemaError");
		})
	);
});
