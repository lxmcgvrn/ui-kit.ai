import { tv } from "tailwind-variants";

/**
 * The steps of a process, side by side, such as a `ProgressList`.
 */
export const stepListStyles = tv({
  base: "group/steps flex gap-2",
});

/**
 * One step, below a line that fills with color once a user reaches it.
 */
export const stepStyles = tv({
  base: [
    "svg-lh flex flex-1 gap-2 pt-2 text-sm font-medium",
    "text-lo-contrast border-md-contrast border-t-2 transition-colors",
    "current:text-hi-contrast current:border-(--theme-default-bg-primary)",
    "data-completed:border-(--theme-default-bg-primary)",
  ],
});
