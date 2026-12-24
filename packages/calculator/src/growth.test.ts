import { assert, describe, it } from "@effect/vitest";
import { Effect } from "effect";
import { calculateGrowth } from "./growth.ts";

const savings = {
	kind: "savingsAccount",
	yearlyRate: 0.04,
	term: 3,
	capitalization: "endOfTerm"
};
const deposit = { ...savings, kind: "deposit" };

describe("calculateGrowth", () => {
	it.effect("renews a 3-month product at the same rate for 12 months", () =>
		Effect.gen(function* () {
			const result = yield* calculateGrowth({ amount: 1000, product: savings, period: 12 });
			assert.deepStrictEqual(result, {
				payments: [
					{ month: 3, interest: 10, tax: 0, balance: 1010 },
					{ month: 6, interest: 10.1, tax: 0, balance: 1020.1 },
					{ month: 9, interest: 10.2, tax: 0, balance: 1030.3 },
					{ month: 12, interest: 10.3, tax: 0, balance: 1040.6 }
				],
				interest: 40.6,
				tax: 0,
				balance: 1040.6,
				monthsWithoutInterest: 0
			});
		})
	);

	it.effect.each([
		{
			name: "monthly capitalization",
			input: { amount: 1000, product: { ...savings, capitalization: "monthly" }, period: 12 },
			balance: 1040.74,
			monthsWithoutInterest: 0
		},
		{
			name: "quarterly capitalization over two terms",
			input: {
				amount: 12345.67,
				product: { ...deposit, yearlyRate: 0.0535, term: 12, capitalization: "quarterly" },
				period: 24
			},
			balance: 13730.19,
			monthsWithoutInterest: 0
		},
		{
			name: "a term that ends between capitalizations",
			input: {
				amount: 1000,
				product: { ...deposit, yearlyRate: 0.05, term: 7, capitalization: "quarterly" },
				period: 7
			},
			balance: 1029.43,
			monthsWithoutInterest: 0
		},
		{
			name: "a savings account that stops mid-term, paid to the end",
			input: { amount: 1000, product: savings, period: 8 },
			balance: 1026.9,
			monthsWithoutInterest: 0
		},
		{
			name: "a deposit that stops mid-term, losing that term's interest",
			input: { amount: 1000, product: deposit, period: 8 },
			balance: 1020.1,
			monthsWithoutInterest: 2
		},
		{
			name: "a deposit longer than the period, earning nothing",
			input: {
				amount: 1000,
				product: { ...deposit, term: 24, capitalization: "monthly" },
				period: 12
			},
			balance: 1000,
			monthsWithoutInterest: 12
		},
		{
			name: "half a grosz, rounded up",
			input: { amount: 0.3, product: { ...deposit, yearlyRate: 0.2, term: 1 }, period: 1 },
			balance: 0.31,
			monthsWithoutInterest: 0
		}
	])("calculates $name", ({ input, balance, monthsWithoutInterest }) =>
		Effect.gen(function* () {
			const result = yield* calculateGrowth(input);
			assert.strictEqual(result.balance, balance);
			assert.strictEqual(result.monthsWithoutInterest, monthsWithoutInterest);
		})
	);

	it.effect.each([
		{ name: "a negative amount", input: { amount: -1, product: savings, period: 12 } },
		{
			name: "a rate given as a percentage",
			input: { amount: 1000, product: { ...savings, yearlyRate: 4 }, period: 12 }
		},
		{
			name: "a zero term",
			input: { amount: 1000, product: { ...savings, term: 0 }, period: 12 }
		},
		{ name: "part of a month", input: { amount: 1000, product: savings, period: 1.5 } },
		{
			name: "an unknown capitalization",
			input: { amount: 1000, product: { ...savings, capitalization: "daily" }, period: 12 }
		},
		{ name: "a missing product", input: { amount: 1000, period: 12 } }
	])("rejects $name", ({ input }) =>
		Effect.gen(function* () {
			const error = yield* Effect.flip(calculateGrowth(input));
			assert.strictEqual(error._tag, "SchemaError");
		})
	);
});
