import { tv } from "tailwind-variants";

export const tagVariants = tv({
  base: [
    "text-center text-sm font-medium",
    // 'shadow-xs',
    "inline-flex shrink-0 items-center justify-center gap-1.5",
    "focus-ring rounded-full border",
    "transition-colors ease-out",
    "svg-lh",
    // padding
    "px-3 py-px",
    "has-data-[slot=slot-left]:pl-1.5",
    "has-data-[slot=slot-right]:pr-1.5",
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
        "hover:border-hi-contrast hover:bg-tint-md-contrast",
        "pressed:border-hi-contrast pressed:bg-tint-hi-contrast",
      ],
      solid: ["hover:bg-accent-md-contrast", "pressed:bg-accent-hi-contrast"],
    },
  },
});
