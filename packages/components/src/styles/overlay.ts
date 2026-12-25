import { tv } from "tailwind-variants";

/**
 * A box that opens next to its trigger, such as a `Popover` or `Tooltip`. It fades, and slides a little away from its trigger.
 */
export const overlayStyles = tv({
  base: [
    "rounded-sm transition-[opacity,translate] duration-200 ease-out",
    "entering:opacity-0 exiting:opacity-0 exiting:ease-in",
    "placement-top:entering:translate-y-1 placement-top:exiting:translate-y-1",
    "placement-right:entering:-translate-x-1 placement-right:exiting:-translate-x-1",
    "placement-bottom:entering:-translate-y-1 placement-bottom:exiting:-translate-y-1",
    "placement-left:entering:translate-x-1 placement-left:exiting:translate-x-1",
    // the page behind it reacts at once
    "exiting:pointer-events-none",
  ],
});

/**
 * The arrow of an overlay, which points at its trigger. It's drawn pointing down.
 */
export const overlayArrowStyles = tv({
  base: [
    "group-placement-left:-rotate-90 group-placement-right:rotate-90 group-placement-bottom:rotate-180",
    "forced-colors:fill-[Canvas] forced-colors:stroke-[ButtonBorder]",
  ],
});
