import { Effect } from "effect";
import { type Growth, growth, type GrowthInput } from "./growth.ts";
import type { TaxRules } from "./tax-rules.ts";
import { type Withdrawal, withdraw } from "./withdrawal.ts";
import { checkYearlyLimit } from "./yearly-limit.ts";

export interface IkeResult {
	readonly growth: Growth;
	/** Before meeting the conditions: tax on the interest. */
	readonly early: Withdrawal;
	/** From age 60 (or 55 with pension rights), at least 5 years after a single deposit: no tax. */
	readonly qualifying: Withdrawal;
}

/** Interest isn't taxed inside IKE. Fails with `OverYearlyLimit` when the amount is too large. */
export const inIke = Effect.fnUntraced(function* (input: GrowthInput, { ike }: TaxRules) {
	yield* checkYearlyLimit("IKE", input.amount, ike.yearlyLimit);
	const untaxed = growth(input);
	const result: IkeResult = {
		growth: untaxed,
		early: withdraw(untaxed.balance, untaxed.interest, ike.earlyRate),
		qualifying: withdraw(untaxed.balance, 0, 0)
	};
	return result;
});
