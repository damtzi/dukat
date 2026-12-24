import { BigDecimal } from "effect";

/** To the nearest grosz, half up. */
export const roundToGrosz = BigDecimal.round({ scale: 2, mode: "half-from-zero" });

/** Up to the next full grosz (Ordynacja podatkowa art. 63 § 1a). */
export const roundUpToGrosz = BigDecimal.round({ scale: 2, mode: "ceil" });

/** To the nearest whole złoty, half up (Ordynacja podatkowa art. 63 § 1). */
export const roundToZloty = BigDecimal.round({ scale: 0, mode: "half-from-zero" });
