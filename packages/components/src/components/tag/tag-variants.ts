import { tv } from "tailwind-variants";

import { intentStyles } from "../../styles/intent";

export const tagVariants = tv({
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
      default: "border-md-contrast bg-tint-lo-contrast text-lo-contrast",
      solid: "border-md-contrast bg-accent-lo-contrast text-hi-contrast",
    },
  },
});

/**
 * A tag that can be pressed, such as a `TagButton` or `TagLink`.
 */
export const pressableTagVariants = tv({
  extend: tagVariants,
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
