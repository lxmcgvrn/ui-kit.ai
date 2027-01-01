import { tv } from "tailwind-variants";

/**
 * A choice, such as a `CheckboxField`, with its description and error lined up below its label.
 */
export const choiceFieldStyles = tv({
  base: [
    "group/field",

    // The description and error read the variables, to line up with the label, right below it.
    "flex flex-col [--choice-gap:0px]",
    "[--choice-indent:--spacing(7)]",

    "invalid:intent-error",
    "in-[[role=group],[role=radiogroup]]:mb-1",
    "in-[[role=group],[role=radiogroup]]:last-of-type:mb-2",
  ],
});

/**
 * The part of a choice that a user clicks: its box, and its label.
 */
export const choiceButtonStyles = tv({
  base: [
    "group/choice",

    "flex items-center gap-3",
    // a wider area to click, as a table's checkboxes have no text
    "-mx-1 px-1",
    "text-sm font-medium text-hi-contrast",
    "cursor-pointer",

    "invalid:intent-error",
    "disabled:cursor-not-allowed disabled:opacity-50",
  ],
});

/**
 * The box that shows whether a choice is selected, which fills with color when it is.
 */
export const choiceBoxStyles = tv({
  base: [
    "size-4",
    "flex shrink-0 items-center justify-center",
    "border border-md-contrast",
    "outline-offset-2 outline-focus",
    "transition-colors ease-out",

    "group-focus-visible/choice:outline-2",
  ],
  variants: {
    isChecked: {
      false: [
        "bg-base-raised",

        "group-hover/choice:border-hi-contrast",
        "group-hover/choice:bg-tint-lo-contrast",
        "group-pressed/choice:border-hi-contrast",
        "group-pressed/choice:bg-tint-md-contrast",
      ],
      true: [
        "bg-accent-lo-contrast",

        "group-hover/choice:bg-accent-md-contrast",
        "group-pressed/choice:bg-accent-hi-contrast",
      ],
    },
  },
});
