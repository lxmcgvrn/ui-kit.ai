import { tv } from "tailwind-variants";

export const tagVariants = tv({
  base: [
    // layout
    "svg-lh inline-flex shrink-0 items-center justify-center gap-1.5",
    // spacing
    "px-3 py-px",
    // shape
    "rounded-full border",
    // text
    "text-center text-sm font-medium",
    // motion
    "transition-colors ease-out",
    // context
    "has-data-[slot=slot-left]:pl-1.5",
    "has-data-[slot=slot-right]:pr-1.5",
    // focus
    "focus-ring",
  ],
  defaultVariants: {
    isDashed: false,
    variant: "default",
  },
  variants: {
    isDashed: {
      false: "border-solid",
      true: "border-dashed",
    },
    variant: {
      default: "bg-tint-lo-contrast border-md-contrast text-lo-contrast",
      solid: "bg-accent-lo-contrast border-md-contrast text-on-accent",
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
        // hover
        "hover:border-hi-contrast hover:bg-tint-md-contrast",
        // pressed
        "pressed:border-hi-contrast pressed:bg-tint-hi-contrast",
      ],
      solid: [
        // hover
        "hover:bg-accent-md-contrast",
        // pressed
        "pressed:bg-accent-hi-contrast",
      ],
    },
  },
});
