import { tv } from "tailwind-variants";

/**
 * A choice, such as a `CheckboxField`, with its description and error lined up below its label.
 */
export const choiceFieldStyles = tv({
  base: [
    "group flex flex-col",
    "in-[[role=group],[role=radiogroup]]:mb-1",
    "in-[[role=group],[role=radiogroup]]:last-of-type:mb-2",
    "*:[[slot]]:ms-7",
    "*:[[slot=description]]:mt-0!",
  ],
});

/**
 * The part of a choice that a user clicks: its box, and its label.
 */
export const choiceButtonStyles = tv({
  base: [
    "group flex items-center gap-3",
    "-mx-1 px-1",
    "focus-ring rounded-sm transition",
    "text-hi-contrast text-sm font-medium",
    "hover:cursor-pointer",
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
    "bg-base border-md-contrast border",
    "transition-colors",
    // hover
    "group-hover:bg-tint-lo-contrast",
    "group-hover:border-hi-contrast",
    // selected
    "group-selected:bg-primary",
    "group-selected:group-hover:bg-primary",
  ],
});
