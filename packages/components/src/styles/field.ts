import { tv } from "tailwind-variants";

export const fieldStyles = tv({
  base: [
    "px-3 py-1.25",
    "text-sm text-hi-contrast",
    "rounded-sm border",
    "focus-ring",
    "duration-150 ease-out motion-safe:transition-colors",
    "disabled:cursor-not-allowed disabled:text-placeholder",
    "placeholder:text-placeholder",
    "invalid:intent-error",
    "in-data-field-group:bg-transparent",
    "in-data-field-group:border-0",
    "in-data-field-group:focus-visible:outline-0",
  ],
  defaultVariants: {
    isBorderless: false,
  },
  variants: {
    isBorderless: {
      false: [
        "bg-base-raised",
        "border-md-contrast",
        "hover:border-hi-contrast",
        "pressed:border-hi-contrast",
        "focus-within:border-hi-contrast",
        "focus:border-hi-contrast",
        "disabled:border-lo-contrast",
        // focus is in the popover it opened
        "has-aria-expanded:border-hi-contrast",
        "disabled:forced-colors:border-[GrayText]",
      ],
      true: ["bg-transparent", "border-transparent"],
    },
  },
});
