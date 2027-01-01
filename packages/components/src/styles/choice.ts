import { tv } from "tailwind-variants";

/**
 * A choice, such as a `CheckboxField`, with its description and error lined up below its label.
 */
export const choiceFieldStyles = tv({
  base: [
    // layout
    "group flex flex-col",
    // The description and error read these, to line up with the label, right below it.
    "[--choice-gap:0px] [--choice-indent:--spacing(7)]",
    // context
    "in-[[role=group],[role=radiogroup]]:mb-1",
    "in-[[role=group],[role=radiogroup]]:last-of-type:mb-2",
  ],
});

/**
 * The part of a choice that a user clicks: its box, and its label.
 */
export const choiceButtonStyles = tv({
  base: [
    // layout
    "group flex items-center gap-3",
    // spacing
    // a wider area to click, as a table's checkboxes have no text
    "-mx-1 px-1",
    // color
    "text-hi-contrast",
    // text
    "text-sm font-medium",
    // behavior
    "cursor-pointer",
    // invalid
    "invalid:error",
    // disabled
    "disabled:cursor-not-allowed disabled:opacity-50",
  ],
});

/**
 * The box that shows whether a choice is selected, which fills with color when it is.
 */
export const choiceBoxStyles = tv({
  base: [
    // layout
    "flex size-4 shrink-0 items-center justify-center",
    // shape
    "border",
    // color
    "border-md-contrast",
    // motion
    "transition-colors ease-out",
    // focus
    "outline-focus outline-offset-2",
    "group-focus-visible:outline-2",
  ],
  variants: {
    isChecked: {
      false: [
        // color
        "bg-base-raised",
        // hover
        "group-hover:border-hi-contrast group-hover:bg-tint-lo-contrast",
        // pressed
        "group-pressed:border-hi-contrast group-pressed:bg-tint-md-contrast",
      ],
      true: [
        // color
        "bg-accent-lo-contrast",
        // hover
        "group-hover:bg-accent-md-contrast",
        // pressed
        "group-pressed:bg-accent-hi-contrast",
      ],
    },
  },
});
