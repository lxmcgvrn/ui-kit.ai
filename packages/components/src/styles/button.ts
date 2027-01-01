import { tv } from "tailwind-variants";

export const buttonStyles = tv({
  base: [
    // layout
    "svg-lh inline-flex shrink-0 items-center justify-center gap-1.5",
    // spacing
    "px-4 py-1.25",
    // shape
    "rounded-sm border",
    // text
    "text-center text-sm font-medium",
    // behavior
    "cursor-pointer",
    // motion
    "transition-colors ease-out",
    // context
    "in-data-field-group-segment:border-0",
    "has-data-[slot=slot-left]:pl-3",
    "has-data-[slot=slot-right]:pr-3",
    // focus
    "focus-ring",
    "in-data-field-group:focus-visible:outline-0",
    // disabled
    "disabled:cursor-not-allowed disabled:opacity-50",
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
        // shape
        "shadow-xs",
        // color
        "on-accent text-on-accent border-md-contrast bg-accent-lo-contrast",
        // hover
        "hover:bg-accent-md-contrast",
        // pressed
        "pressed:bg-accent-hi-contrast",
      ],
      secondary: [
        // shape
        "shadow-xs",
        // color
        "border-md-contrast text-lo-contrast bg-transparent",
        // hover
        "hover:border-hi-contrast hover:bg-tint-lo-contrast",
        // focus
        "focus-visible:border-hi-contrast",
        // pressed
        "pressed:border-hi-contrast pressed:bg-tint-md-contrast",
      ],
      tertiary: [
        // color
        "text-lo-contrast border-transparent bg-transparent",
        // hover
        "hover:bg-tint-lo-contrast",
        // pressed
        "pressed:bg-tint-md-contrast",
      ],
    },
  },
});
