import { BigDecimal } from "effect";
import { type Growth, growth, type GrowthInput } from "./growth.ts";
import { roundUpToGrosz } from "./money.ts";
import type { TaxRules } from "./tax-rules.ts";

export interface NoWrapperResult {
	readonly growth: Growth;
	readonly tax: number;
	/** What is left after tax. */
	readonly payout: number;
}

/** Belka tax is taken from each interest payment, so only the rest earns further interest. */
export const withoutWrapper = (input: GrowthInput, { belka }: TaxRules): NoWrapperResult => {
	const rate = BigDecimal.fromNumberUnsafe(belka.rate);
	const taxed = growth(input, (interest) => roundUpToGrosz(BigDecimal.multiply(interest, rate)));
	return { growth: taxed, tax: taxed.tax, payout: taxed.balance };
};
