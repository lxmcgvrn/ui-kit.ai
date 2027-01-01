import { tv } from "tailwind-variants";

export const fieldStyles = tv({
  base: [
    "px-3 py-1.25",
    "rounded-sm",
    "text-sm",
    "focus-ring",

    "text-hi-contrast",

    "group-invalid/field:error",
    "placeholder:text-placeholder",
    "invalid:error",
    "disabled:cursor-not-allowed disabled:text-placeholder",
    "in-data-field-group:rounded-none",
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
        "border",
        "transition-colors",

        "border-md-contrast bg-base-raised",

        "focus-within:border-hi-contrast",
        "focus:border-hi-contrast",
        "disabled:border-lo-contrast",
        "has-aria-expanded:border-hi-contrast",
        // focus is in the popover it opened
        "aria-expanded:border-hi-contrast",
        "hover:[&:not([data-disabled])]:border-hi-contrast",

        "forced-colors:border-[Highlight]",
        "focus-visible:forced-colors:border-[ButtonBorder]",
        "disabled:forced-colors:border-[GrayText]",
      ],
      // The border keeps its place, so that a field is the same size with or without it.
      true: ["border", "border-transparent bg-transparent"],
    },
  },
});
