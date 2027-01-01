import { tv } from "tailwind-variants";

export const fieldStyles = tv({
  base: [
    "px-3 py-1.25",
    "rounded-sm border",
    "text-sm text-hi-contrast",
    "focus-ring",
    "transition-colors ease-out",

    "placeholder:text-placeholder",
    "invalid:intent-error",
    "disabled:cursor-not-allowed disabled:text-placeholder",
    // The group draws these for the fields in it.
    "in-data-field-group:border-0",
    "in-data-field-group:bg-transparent",
    "in-data-field-group:focus-visible:outline-0",
  ],
  defaultVariants: {
    isBorderless: false,
  },
  variants: {
    isBorderless: {
      false: [
        "border-md-contrast",
        "bg-base-raised",

        "focus-within:border-hi-contrast",
        "hover:border-hi-contrast",
        "focus:border-hi-contrast",
        "disabled:border-lo-contrast",
        // focus is in the popover it opened
        "has-aria-expanded:border-hi-contrast",
        "pressed:border-hi-contrast",

        "disabled:forced-colors:border-[GrayText]",
      ],
      true: ["border-transparent", "bg-transparent"],
    },
  },
});
