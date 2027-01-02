import { tv } from "tailwind-variants";

import { intentStyles } from "./intent";

/**
 * A value on a scale, such as a `Meter`: its label and its text share a line, above a track.
 */
export const trackLayoutStyles = tv({
  base: [
    "group/field",
    "grid grid-cols-[1fr_auto] items-baseline gap-x-4",
    "w-full",
    "text-sm text-lo-contrast tabular-nums",
  ],
  extend: intentStyles,
});

/**
 * The groove that a value fills.
 */
export const trackStyles = tv({
  base: [
    "col-span-full",
    "h-1.5",
    "bg-tint-hi-contrast",
    "rounded-full",
    "overflow-hidden",
    "forced-colors:border",
  ],
});

/**
 * The filled part of a track, which is as wide as its value.
 */
export const trackFillStyles = tv({
  base: [
    "h-full",
    "bg-accent-lo-contrast",
    "rounded-full",
    "forced-colors:bg-[Highlight]",
  ],
  variants: {
    isIndeterminate: {
      true: ["w-2/5", "animate-indeterminate"],
    },
  },
});
