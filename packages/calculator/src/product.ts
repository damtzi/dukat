import { Schema } from "effect";

/** A whole number of months, from 1 month to 50 years. */
export const Months = Schema.Int.check(Schema.isBetween({ minimum: 1, maximum: 600 })).pipe(
	Schema.brand("Months")
);

export type Months = typeof Months.Type;

/** A yearly rate as a fraction: 0.04 is 4%. */
export const YearlyRate = Schema.Finite.check(Schema.isBetween({ minimum: 0, maximum: 1 })).pipe(
	Schema.brand("YearlyRate")
);

export type YearlyRate = typeof YearlyRate.Type;

/** How often interest is added to the balance. It is always added when a term ends, too. */
export const Capitalization = Schema.Literals(["monthly", "quarterly", "yearly", "endOfTerm"]);

export type Capitalization = typeof Capitalization.Type;

/** A bank deposit (lokata) or a savings account (konto oszczędnościowe). */
export class Product extends Schema.Class<Product>("@dukat/calculator/Product")({
	kind: Schema.Literals(["deposit", "savingsAccount"]),
	yearlyRate: YearlyRate,
	term: Months,
	capitalization: Capitalization
}) {}
