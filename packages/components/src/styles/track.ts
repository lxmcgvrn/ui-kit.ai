import { tv } from "tailwind-variants";

import { intentStyles } from "./intent";

/**
 * A value on a scale, such as a `Meter`: its label and its text share a line, above a track.
 */
export const trackLayoutStyles = tv({
  base: [
    "group/field",

    "w-full",
    "grid grid-cols-[1fr_auto] items-baseline gap-x-4",
    "text-sm tabular-nums",

    "text-lo-contrast",
  ],
  extend: intentStyles,
});

/**
 * The groove that a value fills.
 */
export const trackStyles = tv({
  base: [
    "h-1.5",
    "col-span-full overflow-hidden",
    "rounded-full",

    "bg-tint-hi-contrast",

    "forced-colors:border",
  ],
});

/**
 * The filled part of a track, which is as wide as its value.
 */
export const trackFillStyles = tv({
  base: [
    "h-full",
    "rounded-full",

    "bg-accent-lo-contrast",

    "forced-colors:bg-[Highlight]",
  ],
  variants: {
    isIndeterminate: {
      true: "w-2/5 animate-indeterminate",
    },
  },
});
