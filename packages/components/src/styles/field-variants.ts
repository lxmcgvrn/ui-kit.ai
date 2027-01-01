import { tv } from "tailwind-variants";

export const fieldVariants = tv({
  base: [
    "rounded-sm px-3 py-1.25",
    "text-sm",
    "focus-ring",

    "text-hi-contrast",

    "group-invalid:error",
    "placeholder:text-placeholder",
    "invalid:error",
    "disabled:text-placeholder disabled:cursor-not-allowed",
    "in-data-field-group:rounded-none in-data-field-group:border-0 in-data-field-group:bg-transparent",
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

        // in the field or in the popover it opened
        "focus:border-hi-contrast focus-within:border-hi-contrast",
        "disabled:border-lo-contrast",
        "has-aria-expanded:border-hi-contrast",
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
