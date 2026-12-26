import { tv } from "tailwind-variants";

/**
 * A surface that floats over the page next to its trigger, such as a `Popover` or `Tooltip`, and moves away from the trigger as it opens.
 */
export const overlayStyles = tv({
  base: [
    "border-lo-contrast bg-base-raised text-hi-contrast rounded-sm border",
    "forced-colors:bg-[Canvas]",
    // transition
    "transition-[opacity,translate] duration-200 ease-out will-change-transform",
    "translate-y-0",
    "translate-x-0",
    // transform origin
    "[--origin-x:0]",
    "[--origin-y:0]",
    // placement
    "placement-top:[--origin-y:var(--spacing)]",
    "placement-right:[--origin-x:--spacing(-1)]",
    "placement-bottom:[--origin-y:--spacing(-1)]",
    "placement-left:[--origin-x:var(--spacing)]",
    // entering
    "entering:opacity-0",
    "entering:translate-y-(--origin-y)",
    "entering:translate-x-(--origin-x)",
    // exiting
    "exiting:ease-in",
    "exiting:opacity-0",
    "exiting:translate-y-(--origin-y)",
    "exiting:translate-x-(--origin-x)",
    "exiting:pointer-events-none", // ensure content behind is immediately interactive
  ],
});

/**
 * The arrow that points from an overlay at its trigger. It's inside an `OverlayArrow` with the `group` class.
 */
export const overlayArrowStyles = tv({
  base: [
    "block fill-(--theme-default-bg-base-raised)",
    "stroke-(--theme-default-border-lo-contrast) stroke-1",
    "group-placement-left:-rotate-90",
    "group-placement-right:rotate-90",
    "group-placement-bottom:rotate-180",
    "forced-colors:fill-[Canvas] forced-colors:stroke-[ButtonBorder]",
  ],
});
