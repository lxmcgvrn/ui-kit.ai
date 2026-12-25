import { tv } from "tailwind-variants";

export const buttonStyles = tv({
  base: [
    "focus-ring rounded-sm",
    "in-data-field-group:focus-visible:outline-0",
    "border in-data-field-group-segment:border-0",
    "inline-flex shrink-0 items-center justify-center gap-1.5",
    "text-center text-sm font-medium",
    "cursor-pointer",
    "transition-colors ease-out",
    "px-4 py-1.25",
    "has-data-[slot=slot-left]:pl-3",
    "has-data-[slot=slot-right]:pr-3",
    "svg-lh",
    "disabled:cursor-not-allowed",
    "disabled:opacity-50",
  ],
  defaultVariants: {
    variant: "primary",
  },
  variants: {
    isIcon: {
      false: "in-data-field-group-segment:px-3",
      true: "px-2",
    },
    variant: {
      primary: [
        "on-accent text-on-accent",
        "shadow-xs",
        "border-md-contrast bg-accent-lo-contrast",
        "hover:bg-accent-md-contrast",
        "pressed:bg-accent-hi-contrast",
      ],
      secondary: [
        "shadow-xs",
        "border-md-contrast text-lo-contrast bg-transparent",
        "hover:border-hi-contrast hover:bg-tint-lo-contrast",
        "focus-visible:border-hi-contrast",
        "pressed:border-hi-contrast pressed:bg-tint-md-contrast",
      ],
      tertiary: [
        "text-lo-contrast border-transparent bg-transparent",
        "hover:bg-tint-lo-contrast",
        "pressed:bg-tint-md-contrast",
      ],
    },
  },
});
