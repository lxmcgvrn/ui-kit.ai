import { tv } from "tailwind-variants";

import { intentStyles } from "../../styles/intent";

export const tagStyles = tv({
  base: [
    "svg-lh",
    "inline-flex shrink-0 items-center justify-center gap-1.5",
    "px-3 py-px",
    "rounded-full border",
    "text-center text-sm font-medium",
    "focus-ring",
    "transition-colors ease-out",

    "has-data-[slot=slot-left]:pl-1.5",
    "has-data-[slot=slot-right]:pr-1.5",
  ],
  defaultVariants: {
    isDashed: false,
    variant: "default",
  },
  extend: intentStyles,
  variants: {
    isDashed: {
      false: "border-solid",
      true: "border-dashed",
    },
    variant: {
      default: [
        "border-md-contrast",
        "text-lo-contrast",
        "bg-tint-lo-contrast",
      ],
      solid: [
        "border-md-contrast",
        "text-hi-contrast",
        "bg-accent-lo-contrast",
      ],
    },
  },
});

/**
 * A tag that can be pressed, such as a `TagButton` or `TagLink`.
 */
export const pressableTagStyles = tv({
  extend: tagStyles,
  variants: {
    variant: {
      default: [
        "hover:border-hi-contrast hover:bg-tint-md-contrast",
        "pressed:border-hi-contrast pressed:bg-tint-hi-contrast",
      ],
      solid: ["hover:bg-accent-md-contrast", "pressed:bg-accent-hi-contrast"],
    },
  },
});
