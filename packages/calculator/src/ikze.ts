import { BigDecimal, Effect, Schema } from "effect";
import { type Growth, growth, type GrowthInput } from "./growth.ts";
import { roundToZloty } from "./money.ts";
import type { TaxRules } from "./tax-rules.ts";
import { type Withdrawal, withdraw } from "./withdrawal.ts";
import { checkYearlyLimit } from "./yearly-limit.ts";

/** The income tax bracket (skala podatkowa) as a fraction: 12% or 32%. */
export const TaxBracket = Schema.Literals([0.12, 0.32]);

export type TaxBracket = typeof TaxBracket.Type;

export interface IkzeResult {
	readonly growth: Growth;
	/** Before meeting the conditions: the whole amount is taxed as income. */
	readonly early: Withdrawal;
	/** From age 65, with contributions in at least 5 calendar years. One deposit isn't enough. */
	readonly qualifying: Withdrawal;
	/** Income tax returned after the yearly tax return. Not included in the payouts. */
	readonly taxRelief: number;
}

/**
 * Interest isn't taxed inside IKZE. Assumes that neither the deposit nor the withdrawal moves the
 * saver into another bracket. Fails with `OverYearlyLimit` when the amount is too large.
 */
export const inIkze = Effect.fnUntraced(function* (
	input: GrowthInput & { readonly taxBracket: TaxBracket },
	{ ikze }: TaxRules
) {
	yield* checkYearlyLimit("IKZE", input.amount, ikze.yearlyLimit);
	const untaxed = growth(input);
	const taxRelief = roundToZloty(
		BigDecimal.multiply(
			BigDecimal.fromNumberUnsafe(input.amount),
			BigDecimal.fromNumberUnsafe(input.taxBracket)
		)
	);
	const result: IkzeResult = {
		growth: untaxed,
		early: withdraw(untaxed.balance, untaxed.balance, input.taxBracket),
		qualifying: withdraw(untaxed.balance, untaxed.balance, ikze.qualifyingRate),
		taxRelief: BigDecimal.toNumberUnsafe(taxRelief)
	};
	return result;
});
