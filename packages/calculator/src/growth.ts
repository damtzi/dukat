import { BigDecimal, Effect, Schema } from "effect";
import { Amount } from "./amount.ts";
import { roundToGrosz } from "./money.ts";
import { type Capitalization, Months, Product } from "./product.ts";

export class GrowthInput extends Schema.Class<GrowthInput>("@dukat/calculator/GrowthInput")({
	amount: Amount,
	product: Product,
	/** How long to compare over. Separate from the product's term, which renews until then. */
	period: Months
}) {}

export interface InterestPayment {
	/** Months since the start. */
	readonly month: number;
	/** Before tax. */
	readonly interest: number;
	readonly tax: number;
	/** After this payment. */
	readonly balance: number;
}

export interface Growth {
	readonly payments: ReadonlyArray<InterestPayment>;
	/** Before tax. */
	readonly interest: number;
	readonly tax: number;
	readonly balance: number;
	/** Months at the end that earn nothing, because the deposit's last term isn't finished. */
	readonly monthsWithoutInterest: number;
}

/** The tax to take from one interest payment. */
export type InterestTax = (interest: BigDecimal.BigDecimal) => BigDecimal.BigDecimal;

const zero = BigDecimal.fromNumberUnsafe(0);

const monthsPerCapitalization: Record<Capitalization, number> = {
	monthly: 1,
	quarterly: 3,
	yearly: 12,
	endOfTerm: Infinity
};

/** Breaking a deposit forfeits the current term's interest. A savings account pays for every month. */
const earningMonths = ({ product, period }: GrowthInput): number =>
	product.kind === "deposit" ? period - (period % product.term) : period;

const paymentMonths = (product: Product, lastMonth: number): ReadonlyArray<number> =>
	Array.from({ length: lastMonth }, (_, index) => index + 1).filter((month) => {
		const monthOfTerm = month % product.term;
		return (
			month === lastMonth ||
			monthOfTerm === 0 ||
			monthOfTerm % monthsPerCapitalization[product.capitalization] === 0
		);
	});

/** Interest for whole months, each counted as 1/12 of a year, rounded to the nearest grosz. */
const interestFor = (
	balance: BigDecimal.BigDecimal,
	yearlyRate: number,
	months: number
): BigDecimal.BigDecimal =>
	BigDecimal.multiply(balance, BigDecimal.fromNumberUnsafe(yearlyRate)).pipe(
		BigDecimal.multiply(BigDecimal.fromNumberUnsafe(months)),
		BigDecimal.divideUnsafe(BigDecimal.fromNumberUnsafe(12)),
		roundToGrosz
	);

/** Adds interest over the period, less the tax on each payment. Without `taxOn`, there is no tax. */
export const growth = (input: GrowthInput, taxOn: InterestTax = () => zero): Growth => {
	const { amount, product, period } = input;
	const lastMonth = earningMonths(input);

	let balance = BigDecimal.fromNumberUnsafe(amount);
	let totalInterest = zero;
	let totalTax = zero;
	let previousMonth = 0;
	const payments: Array<InterestPayment> = [];

	for (const month of paymentMonths(product, lastMonth)) {
		const interest = interestFor(balance, product.yearlyRate, month - previousMonth);
		const tax = taxOn(interest);
		balance = BigDecimal.sum(balance, BigDecimal.subtract(interest, tax));
		totalInterest = BigDecimal.sum(totalInterest, interest);
		totalTax = BigDecimal.sum(totalTax, tax);
		previousMonth = month;
		payments.push({
			month,
			interest: BigDecimal.toNumberUnsafe(interest),
			tax: BigDecimal.toNumberUnsafe(tax),
			balance: BigDecimal.toNumberUnsafe(balance)
		});
	}

	return {
		payments,
		interest: BigDecimal.toNumberUnsafe(totalInterest),
		tax: BigDecimal.toNumberUnsafe(totalTax),
		balance: BigDecimal.toNumberUnsafe(balance),
		monthsWithoutInterest: period - lastMonth
	};
};

/** Checks untrusted input, then calculates growth before tax. Fails with a `SchemaError` in the error channel. */
export const calculateGrowth = Effect.fnUntraced(function* (input: unknown) {
	return growth(yield* Schema.decodeUnknownEffect(GrowthInput)(input));
});
