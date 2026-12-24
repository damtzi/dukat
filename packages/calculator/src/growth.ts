import { BigDecimal, Effect, Schema } from "effect";
import { Amount } from "./amount.ts";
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
	readonly interest: number;
}

export interface Growth {
	readonly payments: ReadonlyArray<InterestPayment>;
	readonly interest: number;
	readonly balance: number;
	/** Months at the end that earn nothing, because the deposit's last term isn't finished. */
	readonly monthsWithoutInterest: number;
}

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
		BigDecimal.round({ scale: 2, mode: "half-from-zero" })
	);

/** Balance and interest before tax. */
export const growth = (input: GrowthInput): Growth => {
	const { amount, product, period } = input;
	const lastMonth = earningMonths(input);
	const start = BigDecimal.fromNumberUnsafe(amount);

	let balance = start;
	let previousMonth = 0;
	const payments: Array<InterestPayment> = [];

	for (const month of paymentMonths(product, lastMonth)) {
		const interest = interestFor(balance, product.yearlyRate, month - previousMonth);
		payments.push({ month, interest: BigDecimal.toNumberUnsafe(interest) });
		balance = BigDecimal.sum(balance, interest);
		previousMonth = month;
	}

	return {
		payments,
		interest: BigDecimal.toNumberUnsafe(BigDecimal.subtract(balance, start)),
		balance: BigDecimal.toNumberUnsafe(balance),
		monthsWithoutInterest: period - lastMonth
	};
};

/** Checks untrusted input, then calculates. Fails with a `SchemaError` in the error channel. */
export const calculateGrowth = Effect.fnUntraced(function* (input: unknown) {
	return growth(yield* Schema.decodeUnknownEffect(GrowthInput)(input));
});
