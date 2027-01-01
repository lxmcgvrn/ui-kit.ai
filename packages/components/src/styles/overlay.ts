import { tv } from "tailwind-variants";

/**
 * A surface that floats over the page next to its trigger, such as a `Popover` or `Tooltip`, and moves away from the trigger as it opens.
 */
export const overlayStyles = tv({
  base: [
    // layout
    "translate-0 [--origin-x:0] [--origin-y:0]",
    // shape
    "rounded-sm border",
    // color
    "border-lo-contrast bg-base-raised text-hi-contrast",
    // motion
    "transition-[opacity,translate] duration-200 ease-out will-change-transform",
    // media
    "forced-colors:bg-[Canvas]",
    // context
    "placement-top:[--origin-y:var(--spacing)]",
    "placement-right:[--origin-x:--spacing(-1)]",
    "placement-bottom:[--origin-y:--spacing(-1)]",
    "placement-left:[--origin-x:var(--spacing)]",
    // entering
    "entering:opacity-0 entering:translate-y-(--origin-y) entering:translate-x-(--origin-x)",
    // exiting
    "exiting:ease-in exiting:opacity-0 exiting:translate-y-(--origin-y) exiting:translate-x-(--origin-x)",
    // ensure content behind is immediately interactive
    "exiting:pointer-events-none",
  ],
});

/**
 * The arrow that points from an overlay at its trigger. It's inside an `OverlayArrow` with the `group` class.
 */
export const overlayArrowStyles = tv({
  base: [
    // layout
    "block",
    // color
    "fill-(--theme-default-bg-base-raised) stroke-(--theme-default-border-lo-contrast) stroke-1",
    // media
    "forced-colors:fill-[Canvas] forced-colors:stroke-[ButtonBorder]",
    // context
    "group-placement-left:-rotate-90",
    "group-placement-right:rotate-90",
    "group-placement-bottom:rotate-180",
  ],
});
