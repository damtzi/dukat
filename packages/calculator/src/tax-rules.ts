import { Effect, Schema } from "effect";

/** The tax rules of one year. Rates are fractions: 0.19 is 19%. */
export interface TaxRules {
	readonly year: number;
	/** The day the rules were last checked against their sources. */
	readonly asOf: string;
	/** Tax on interest, taken by the bank at each payment. */
	readonly belka: { readonly rate: number; readonly source: string };
}

const rules2027: TaxRules = {
	year: 2027,
	asOf: "2026-12-24",
	belka: { rate: 0.19, source: "PIT art. 30a ust. 1 pkt 3; Ordynacja podatkowa art. 63 § 1a" }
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
