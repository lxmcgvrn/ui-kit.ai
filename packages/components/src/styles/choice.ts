import { tv } from "tailwind-variants";

/**
 * A choice, such as a `CheckboxField`, with its description and error lined up below its label.
 */
export const choiceFieldStyles = tv({
  base: [
    "group flex flex-col",
    "in-[[role=group],[role=radiogroup]]:mb-1",
    "in-[[role=group],[role=radiogroup]]:last-of-type:mb-2",
    // Line the description and error up with the label. `:where` lets a class of
    // their own, such as `ms-0`, move them.
    "[:where(&>[slot])]:ms-7",
    "*:[[slot=description]]:mt-0!",
  ],
});

/**
 * The part of a choice that a user clicks: its box, and its label.
 */
export const choiceButtonStyles = tv({
  base: [
    "group flex items-center gap-3",
    // a wider area to click, as a table's checkboxes have no text
    "-mx-1 px-1",
    "text-hi-contrast text-sm font-medium",
    "cursor-pointer",
    "disabled:cursor-not-allowed disabled:opacity-50",
    "invalid:error",
  ],
});

/**
 * The box that shows whether a choice is selected, which fills with color when it is.
 */
export const choiceBoxStyles = tv({
  base: [
    "flex size-4 shrink-0 items-center justify-center",
    "border-md-contrast border",
    "outline-focus outline-offset-2 group-focus-visible:outline-2",
    "transition-colors ease-out",
  ],
  variants: {
    isChecked: {
      false: [
        "bg-base-raised",
        "group-hover:border-hi-contrast group-hover:bg-tint-lo-contrast",
        "group-pressed:border-hi-contrast group-pressed:bg-tint-md-contrast",
      ],
      true: [
        "bg-accent-lo-contrast",
        "group-hover:bg-accent-md-contrast",
        "group-pressed:bg-accent-hi-contrast",
      ],
    },
  },
});
