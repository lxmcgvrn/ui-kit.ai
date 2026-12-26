import { tv } from "tailwind-variants";

export const tagVariants = tv({
  base: [
    "text-center text-sm font-medium",
    // 'shadow-xs',
    "inline-flex shrink-0 items-center justify-center gap-1.5",
    "focus-ring rounded-full border",
    "transition-colors ease-out",
    "pressed:duration-0 focus:duration-500",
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
    // `data-hovered` comes from React Aria, so `Tag` itself, which isn't interactive, doesn't react.
    variant: {
      default: [
        "bg-tint-hi-contrast/80 border-md-contrast text-lo-contrast",
        "data-hovered:bg-tint-hi-contrast",
        "pressed:border-hi-contrast pressed:bg-tint-hi-contrast",
      ],
      solid: [
        "bg-accent-md-contrast border-md-contrast text-on-accent",
        "data-hovered:bg-accent-lo-contrast",
        "pressed:bg-accent-md-contrast",
      ],
    },
  },
});
