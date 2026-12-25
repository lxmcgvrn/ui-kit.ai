import { tv } from "tailwind-variants";

/**
 * A field, such as a `TextField`, which holds a label, a control and an error.
 */
export const fieldStyles = tv({
  base: "group invalid:error relative w-full",
});

/**
 * What a user types in or picks from, such as an `Input` or a `SelectButton`.
 */
export const fieldControlStyles = tv({
  base: [
    "text-hi-contrast text-sm",
    "px-3 py-1.25",
    "focus-ring rounded-sm",
    "disabled:text-placeholder disabled:cursor-not-allowed",
    "placeholder:text-placeholder",
    // invalid
    "invalid:error group-invalid:error",
    "in-data-field-group:rounded-none in-data-field-group:border-0 in-data-field-group:bg-transparent",
    "in-data-field-group:focus-visible:outline-0",
  ],
  defaultVariants: {
    isBorderless: false,
  },
  variants: {
    isBorderless: {
      false: [
        [
          "border-md-contrast border",
          "bg-base",
          "transition-colors",
          // hover
          "hover:[&:not([data-disabled])]:border-hi-contrast",
          // focus visible
          "focus-visible:border-hi-contrast",
          "focus-visible:forced-colors:border-[ButtonBorder]",
          // disabled
          "disabled:border-lo-contrast disabled:forced-colors:border-[GrayText]",
          "forced-colors:border-[Highlight]",
        ],
      ],
      // The border keeps its place, so that a field is the same size with or without it.
      true: ["border border-transparent", "bg-transparent"],
    },
  },
});
