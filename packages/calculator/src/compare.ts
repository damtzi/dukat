import { Effect, Schema } from "effect";
import { Amount } from "./amount.ts";
import { inIke } from "./ike.ts";
import { inIkze, TaxBracket } from "./ikze.ts";
import { withoutWrapper } from "./no-wrapper.ts";
import { inOki } from "./oki.ts";
import { Months, Product } from "./product.ts";
import { taxRulesFor } from "./tax-rules.ts";

/** Only the amount is required. */
export class ComparisonInput extends Schema.Class<ComparisonInput>(
	"@dukat/calculator/ComparisonInput"
)({
	amount: Amount,
	/**
	 * An example, not a current market offer: savings accounts often promise a rate for 3 months.
	 * Monthly, because that is how savings accounts usually pay interest.
	 */
	product: Product.pipe(
		Schema.withDecodingDefault(
			Effect.succeed({
				kind: "savingsAccount",
				yearlyRate: 0.04,
				term: 3,
				capitalization: "monthly"
			} as const)
		)
	),
	/** One year, because rates are yearly and it's one tax year in OKI. */
	period: Months.pipe(Schema.withDecodingDefault(Effect.succeed(12))),
	/** The lower bracket, because it covers income up to 120,000 PLN a year. */
	taxBracket: TaxBracket.pipe(Schema.withDecodingDefault(Effect.succeed(0.12 as const))),
	/** The deposit is made on 1 January. 2027 is the first year of OKI. */
	year: Schema.Int.pipe(Schema.withDecodingDefault(Effect.succeed(2027)))
}) {}

/**
 * Compares all options for one deposit. IKE and IKZE are a `Result`, because an amount over their
 * yearly limit fails only that option. Invalid input or a year without tax rules fails everything.
 */
export const compare = Effect.fnUntraced(function* (untrusted: unknown) {
	const input = yield* Schema.decodeUnknownEffect(ComparisonInput)(untrusted);
	const rules = yield* taxRulesFor(input.year);
	return {
		input,
		noWrapper: withoutWrapper(input, rules),
		oki: inOki(input, rules),
		ike: yield* Effect.result(inIke(input, rules)),
		ikze: yield* Effect.result(inIkze(input, rules))
	};
});

export type Comparison = Effect.Success<ReturnType<typeof compare>>;
