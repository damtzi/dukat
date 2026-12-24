import { Effect, Schema } from "effect";

export class OverYearlyLimit extends Schema.TaggedError<OverYearlyLimit>()("OverYearlyLimit", {
	wrapper: Schema.Literals(["IKE", "IKZE"]),
	amount: Schema.Number,
	limit: Schema.Number
}) {}

export const checkYearlyLimit = Effect.fnUntraced(function* (
	wrapper: "IKE" | "IKZE",
	amount: number,
	limit: number
) {
	if (amount > limit) {
		return yield* new OverYearlyLimit({ wrapper, amount, limit });
	}
});
