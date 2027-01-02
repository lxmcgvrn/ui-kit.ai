import { ColorThumb as RACColorThumb } from "react-aria-components";
import { tv } from "tailwind-variants";

/**
 * The handle a user drags across colors, filled with the color under it.
 */
export function ColorThumb() {
  return <RACColorThumb className={thumbStyles()} />;
}
ColorThumb.displayName = "ColorThumb";

const thumbStyles = tv({
  base: [
    "top-1/2",
    "size-6",
    "rounded-full border-3",
    // eslint-disable-next-line better-tailwindcss/no-restricted-classes -- It's on a user's colors, not the theme's.
    "border-[#ffffff]",
    "shadow-lg",
    "focus-ring",
  ],
});
