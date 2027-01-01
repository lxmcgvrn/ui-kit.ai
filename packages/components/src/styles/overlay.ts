import { tv } from "tailwind-variants";

/**
 * A surface that floats over the page next to its trigger, such as a `Popover` or `Tooltip`, and moves away from the trigger as it opens.
 */
export const overlayStyles = tv({
  base: [
    "translate-0",
    "[--origin-x:0] [--origin-y:0]",
    "rounded-sm border border-lo-contrast",
    "text-hi-contrast",
    "transition-[opacity,translate] duration-200 ease-out",
    "will-change-transform",
    "bg-base-raised",

    "placement-left:[--origin-x:var(--spacing)]",
    "placement-right:[--origin-x:--spacing(-1)]",
    "placement-top:[--origin-y:var(--spacing)]",
    "placement-bottom:[--origin-y:--spacing(-1)]",
    "entering:translate-x-(--origin-x)",
    "entering:translate-y-(--origin-y)",
    "entering:opacity-0",
    // ensure content behind is immediately interactive
    "exiting:pointer-events-none",
    "exiting:translate-x-(--origin-x)",
    "exiting:translate-y-(--origin-y)",
    "exiting:ease-in",
    "exiting:opacity-0",

    "forced-colors:bg-[Canvas]",
  ],
});

/**
 * The arrow that points from an overlay at its trigger. It's inside an `OverlayArrow` with the `group` class.
 */
export const overlayArrowStyles = tv({
  base: [
    "block",
    "fill-(--theme-default-bg-base-raised)",
    "stroke-(--theme-default-border-lo-contrast) stroke-1",

    "group-placement-left/overlay-arrow:-rotate-90",
    "group-placement-right/overlay-arrow:rotate-90",
    "group-placement-bottom/overlay-arrow:rotate-180",

    "forced-colors:fill-[Canvas]",
    "forced-colors:stroke-[ButtonBorder]",
  ],
});
