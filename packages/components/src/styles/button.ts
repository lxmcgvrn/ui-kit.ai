import { tv } from "tailwind-variants";

import { intentStyles } from "./intent";

export const buttonStyles = tv({
  base: [
    "svg-lh",
    "inline-flex shrink-0 items-center justify-center gap-1.5",
    "px-4 py-1.25",
    "rounded-sm border",
    "text-center text-sm font-medium",
    "cursor-pointer focus-ring",
    "duration-150 ease-out motion-safe:transition-colors",
    "disabled:cursor-not-allowed disabled:opacity-50",
    "in-data-field-group:focus-visible:outline-0",
    "in-data-field-group-segment:border-0",
    "has-data-[slot=slot-left]:pl-3",
    "has-data-[slot=slot-right]:pr-3",
  ],
  compoundVariants: [
    {
      className: "text-lo-contrast",
      intent: ["error", "success", "warning"],
      variant: "tertiary",
    },
  ],
  defaultVariants: {
    variant: "primary",
  },
  extend: intentStyles,
  variants: {
    isIcon: {
      false: "in-data-field-group-segment:px-3",
      true: "px-2",
    },
    variant: {
      primary: [
        "border-md-contrast",
        "shadow-xs",
        "text-on-accent",
        "bg-accent-lo-contrast",
        "hover:bg-accent-md-contrast",
        "pressed:bg-accent-hi-contrast",
      ],
      secondary: [
        "border-md-contrast",
        "shadow-xs",
        "text-lo-contrast",
        "bg-transparent",
        "hover:border-hi-contrast hover:bg-tint-lo-contrast",
        "focus-visible:border-hi-contrast",
        "pressed:border-hi-contrast pressed:bg-tint-md-contrast",
      ],
      tertiary: [
        "border-transparent",
        "text-inherit",
        "bg-transparent",
        "hover:bg-tint-lo-contrast",
        "pressed:bg-tint-md-contrast",
      ],
    },
  },
});
