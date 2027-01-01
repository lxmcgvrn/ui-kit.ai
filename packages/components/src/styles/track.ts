import { tv } from "tailwind-variants";

/**
 * A value on a scale, such as a `Meter`: its label and its text share a line, above a track.
 */
export const trackLayoutStyles = tv({
  base: [
    // layout
    "group grid w-full grid-cols-[1fr_auto] items-baseline gap-x-4",
    // color
    "text-lo-contrast",
    // text
    "text-sm tabular-nums",
  ],
});

/**
 * The groove that a value fills.
 */
export const trackStyles = tv({
  base: [
    // layout
    "col-span-full h-1.5 overflow-hidden",
    // shape
    "rounded-full",
    // color
    "bg-tint-hi-contrast",
    // media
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
