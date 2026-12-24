import { BigDecimal, DateTime } from "effect";
import { type Growth, growth, type GrowthInput } from "./growth.ts";
import { roundToGrosz, roundToZloty } from "./money.ts";
import type { TaxRules } from "./tax-rules.ts";

export interface OkiTax {
	readonly averageBalance: number;
	/** The average above the allowance, in whole złoty. */
	readonly taxableBase: number;
	readonly tax: number;
}

export interface OkiYear extends OkiTax {
	readonly year: number;
	/** True for years after the rules' own year, whose rate isn't known yet. */
	readonly rateIsEstimated: boolean;
}

export interface OkiResult {
	readonly growth: Growth;
	readonly years: ReadonlyArray<OkiYear>;
	readonly tax: number;
	/** What is left after tax. The saver pays the tax separately, by 31 May of the next year. */
	readonly payout: number;
}

const zero = BigDecimal.fromNumberUnsafe(0);

/** One year's tax. The average is over the days the account was held, not the whole year. */
export const okiTax = (
	sumOfDailyBalances: BigDecimal.BigDecimal,
	daysHeld: number,
	{ oki }: TaxRules
): OkiTax => {
	const average = BigDecimal.divideUnsafe(
		sumOfDailyBalances,
		BigDecimal.fromNumberUnsafe(daysHeld)
	);
	const aboveAllowance = BigDecimal.subtract(
		average,
		BigDecimal.fromNumberUnsafe(oki.savingsAllowance)
	);
	const taxableBase = roundToZloty(BigDecimal.max(zero, aboveAllowance));
	const tax = roundToZloty(BigDecimal.multiply(taxableBase, BigDecimal.fromNumberUnsafe(oki.rate)));
	return {
		averageBalance: BigDecimal.toNumberUnsafe(roundToGrosz(average)),
		taxableBase: BigDecimal.toNumberUnsafe(taxableBase),
		tax: BigDecimal.toNumberUnsafe(tax)
	};
};

const daysInMonth = (year: number, month: number): number =>
	DateTime.makeUnsafe({ year, month, day: 1 }).pipe(
		DateTime.endOf("month"),
		DateTime.getPartUtc("day")
	);

/**
 * Interest isn't taxed, but the balance is, once a year. The deposit is made on 1 January of the
 * rules' year. Interest for a month is credited on the first day of the next one.
 */
export const inOki = (input: GrowthInput, rules: TaxRules): OkiResult => {
	const untaxed = growth(input);
	const balanceAfter = (month: number): number =>
		untaxed.payments.findLast((payment) => payment.month <= month)?.balance ?? input.amount;

	const taxForYear = (index: number): OkiYear => {
		const year = rules.year + index;
		const monthsBefore = index * 12;
		const monthsHeld = Math.min(12, input.period - monthsBefore);
		let sumOfDailyBalances = zero;
		let daysHeld = 0;
		for (let month = 0; month < monthsHeld; month++) {
			const days = daysInMonth(year, month + 1);
			const balance = BigDecimal.fromNumberUnsafe(balanceAfter(monthsBefore + month));
			sumOfDailyBalances = BigDecimal.sum(
				sumOfDailyBalances,
				BigDecimal.multiply(balance, BigDecimal.fromNumberUnsafe(days))
			);
			daysHeld += days;
		}
		return {
			year,
			rateIsEstimated: year !== rules.year,
			...okiTax(sumOfDailyBalances, daysHeld, rules)
		};
	};

	const years = Array.from({ length: Math.ceil(input.period / 12) }, (_, index) =>
		taxForYear(index)
	);
	const tax = years.reduce((total, year) => total + year.tax, 0);
	const payout = BigDecimal.subtract(
		BigDecimal.fromNumberUnsafe(untaxed.balance),
		BigDecimal.fromNumberUnsafe(tax)
	);
	return { growth: untaxed, years, tax, payout: BigDecimal.toNumberUnsafe(payout) };
};
