import { tv } from "tailwind-variants";

/**
 * A brief message in a box, with its actions at the end, such as an `Alert`.
 */
export const noticeStyles = tv({
  base: [
    "flex w-full items-center gap-3 rounded-lg p-2 pl-3",
    "text-lo-contrast border-lo-contrast border text-sm",
  ],
});
