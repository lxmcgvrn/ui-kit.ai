import { tv } from "tailwind-variants";

/**
 * A `Calendar` or `RangeCalendar`, as tall as six weeks, so that nothing around it moves as the month changes.
 */
export const calendarStyles = tv({
  base: ["relative", "min-h-63 w-fit"],
});
