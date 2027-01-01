import { tv } from "tailwind-variants";

export const fieldVariants = tv({
  base: [
    // spacing
    "px-3 py-1.25",
    // shape
    "rounded-sm",
    // color
    "text-hi-contrast",
    // text
    "text-sm",
    // placeholder
    "placeholder:text-placeholder",
    // context
    "in-data-field-group:rounded-none in-data-field-group:border-0 in-data-field-group:bg-transparent",
    // focus
    "focus-ring",
    "in-data-field-group:focus-visible:outline-0",
    // invalid
    "invalid:error",
    "group-invalid:error",
    // disabled
    "disabled:text-placeholder disabled:cursor-not-allowed",
  ],
  defaultVariants: {
    isBorderless: false,
  },
  variants: {
    isBorderless: {
      false: [
        // shape
        "border",
        // color
        "border-md-contrast bg-base-raised",
        // motion
        "transition-colors",
        // media
        "forced-colors:border-[Highlight]",
        // expanded
        "aria-expanded:border-hi-contrast",
        "has-aria-expanded:border-hi-contrast",
        // hover
        "hover:[&:not([data-disabled])]:border-hi-contrast",
        // focus
        // in the field or in the popover it opened
        "focus:border-hi-contrast focus-within:border-hi-contrast",
        "focus-visible:forced-colors:border-[ButtonBorder]",
        // disabled
        "disabled:border-lo-contrast",
        "disabled:forced-colors:border-[GrayText]",
      ],
      // The border keeps its place, so that a field is the same size with or without it.
      true: [
        // shape
        "border",
        // color
        "border-transparent bg-transparent",
      ],
    },
  },
});
