import { tv } from "tailwind-variants";

export const fieldVariants = tv({
  base: [
    "px-3 py-1.25",
    "rounded-sm",
    "text-hi-contrast",
    "text-sm",
    "focus-ring",
    "placeholder:text-placeholder",
    "in-data-field-group:rounded-none in-data-field-group:border-0 in-data-field-group:bg-transparent",
    "in-data-field-group:focus-visible:outline-0",
    "invalid:error",
    "group-invalid:error",
    "disabled:text-placeholder disabled:cursor-not-allowed",
  ],
  defaultVariants: {
    isBorderless: false,
  },
  variants: {
    isBorderless: {
      false: [
        [
          "border",
          "border-md-contrast bg-base-raised",
          "transition-colors",
          "aria-expanded:border-hi-contrast",
          "has-aria-expanded:border-hi-contrast",
          "forced-colors:border-[Highlight]",
          "hover:[&:not([data-disabled])]:border-hi-contrast",
          // focus, in the field or in the popover it opened
          "focus:border-hi-contrast focus-within:border-hi-contrast",
          "focus-visible:forced-colors:border-[ButtonBorder]",
          "disabled:border-lo-contrast",
          "disabled:forced-colors:border-[GrayText]",
        ],
      ],
      // The border keeps its place, so that a field is the same size with or without it.
      true: ["border", "border-transparent bg-transparent"],
    },
  },
});
