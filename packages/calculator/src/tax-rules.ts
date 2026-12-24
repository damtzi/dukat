import { Effect, Schema } from "effect";

/** The tax rules of one year. Rates are fractions: 0.19 is 19%. */
export interface TaxRules {
	readonly year: number;
	/** The day the rules were last checked against their sources. */
	readonly asOf: string;
	/** Tax on interest, taken by the bank at each payment. */
	readonly belka: { readonly rate: number; readonly source: string };
	/** Yearly tax on the average balance above the allowance for savings. */
	readonly oki: {
		readonly rate: number;
		readonly savingsAllowance: number;
		readonly source: string;
	};
	readonly ike: {
		readonly yearlyLimit: number;
		/** On the interest, when withdrawn early. */
		readonly earlyRate: number;
		readonly source: string;
	};
	readonly ikze: {
		/** For people who aren't self-employed. */
		readonly yearlyLimit: number;
		/** On the whole amount, when the withdrawal conditions are met. */
		readonly qualifyingRate: number;
		readonly source: string;
	};
}

const rules2027: TaxRules = {
	year: 2027,
	asOf: "2026-12-24",
	belka: { rate: 0.19, source: "PIT art. 30a ust. 1 pkt 3; Ordynacja podatkowa art. 63 § 1a" },
	oki: {
		rate: 0.0085,
		savingsAllowance: 25_000,
		source: "Dz.U. 2026 poz. 1098, art. 23, 26 and 43"
	},
	ike: {
		yearlyLimit: 30_099,
		earlyRate: 0.19,
		source: "M.P. 2026 poz. 1081; PIT art. 21 ust. 1 pkt 58a and art. 30a ust. 1 pkt 10"
	},
	ikze: {
		yearlyLimit: 12_039.6,
		qualifyingRate: 0.1,
		source:
			"M.P. 2026 poz. 1062; PIT art. 20 ust. 1, art. 26 ust. 1 pkt 2b and art. 30 ust. 1 pkt 14"
	}
};

const rulesByYear: ReadonlyMap<number, TaxRules> = new Map([[rules2027.year, rules2027]]);

export class MissingTaxRules extends Schema.TaggedError<MissingTaxRules>()("MissingTaxRules", {
	year: Schema.Number
}) {}

export const taxRulesFor = Effect.fnUntraced(function* (year: number) {
	const rules = rulesByYear.get(year);
	if (rules === undefined) {
		return yield* new MissingTaxRules({ year });
	}
	return rules;
});
