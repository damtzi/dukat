import { Schema } from 'effect';

/**
 * An amount of money the user enters, in złoty: not negative, with whole grosze.
 *
 * The brand means a plain `number` is not an `Amount` until it has been decoded,
 * so calculator functions that take an `Amount` never need to re-check it.
 */
export const Amount = Schema.Finite.check(
	Schema.isGreaterThanOrEqualTo(0),
	Schema.isMultipleOf(0.01)
).pipe(Schema.brand('Amount'));

export type Amount = typeof Amount.Type;

/** Parses untrusted input. Fails with a `SchemaError` in the error channel. */
export const decodeAmount = Schema.decodeUnknownEffect(Amount);
