import { BigDecimal } from "effect";
import { roundToZloty } from "./money.ts";

export interface Withdrawal {
	/** The amount the tax is charged on, in whole złoty. */
	readonly taxableBase: number;
	readonly tax: number;
	/** What is left after tax. */
	readonly payout: number;
}

/** Withdraws the whole balance and pays tax once. Base and tax are in whole złoty. */
export const withdraw = (balance: number, taxable: number, rate: number): Withdrawal => {
	const taxableBase = roundToZloty(BigDecimal.fromNumberUnsafe(taxable));
	const tax = roundToZloty(BigDecimal.multiply(taxableBase, BigDecimal.fromNumberUnsafe(rate)));
	return {
		taxableBase: BigDecimal.toNumberUnsafe(taxableBase),
		tax: BigDecimal.toNumberUnsafe(tax),
		payout: BigDecimal.toNumberUnsafe(
			BigDecimal.subtract(BigDecimal.fromNumberUnsafe(balance), tax)
		)
	};
};
