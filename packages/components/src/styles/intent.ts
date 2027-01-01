import { tv } from "tailwind-variants";

import type { Intent } from "../types/intent";

/**
 * Restyles an element, and everything in it, in the color of an intent. Extend it to take an `intent`.
 */
export const intentStyles = tv({
  variants: {
    intent: {
      error: "intent-error",
      success: "intent-success",
      warning: "intent-warning",
    } satisfies Record<Intent, string>,
  },
});
