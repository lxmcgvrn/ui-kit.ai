import { tv } from "tailwind-variants";

/**
 * A value on a scale, such as a `Meter`: its label and its text share a line, above a track.
 */
export const trackLayoutStyles = tv({
  base: [
    "group grid w-full grid-cols-[1fr_auto] items-baseline gap-x-4",
    "text-sm tabular-nums",

    "text-lo-contrast",
  ],
});

/**
 * The groove that a value fills.
 */
export const trackStyles = tv({
  base: [
    "col-span-full h-1.5 overflow-hidden",
    "rounded-full",

    "bg-tint-hi-contrast",

    "forced-colors:border",
  ],
});

/**
 * The filled part of a track, which is as wide as its value.
 */
export const trackFillStyles = tv({
  base: "bg-accent-lo-contrast h-full rounded-full forced-colors:bg-[Highlight]",
  variants: {
    isIndeterminate: {
      true: "animate-indeterminate w-2/5",
    },
  },
});
