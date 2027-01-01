import type { HTMLProps, ReactNode } from "react";

import { tv, twMerge } from "tailwind-variants";

export interface TopNavProps extends HTMLProps<HTMLElement> {
  /**
   * The bar's content, such as a logo and links.
   */
  children?: ReactNode;
  /**
   * The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element.
   */
  className?: string;
  /**
   * Whether the nav stays at the top of the page as it scrolls.
   */
  sticky?: boolean;
}

/**
 * {@linkcode TopNav} is a bar of navigation at the top of the page, which stays in view while the page scrolls.
 */
export function TopNav({ sticky = true, ...props }: TopNavProps) {
  return (
    <nav
      {...props}
      className={twMerge(topNavStyles({ sticky }), props.className)}
    />
  );
}
TopNav.displayName = "TopNav";

const topNavStyles = tv({
  base: [
    "h-12",
    "flex items-center justify-between",
    "px-6 py-2",
    "border-b",

    "border-lo-contrast bg-base",
  ],
  variants: {
    sticky: {
      true: "sticky top-0 z-50",
    },
  },
});
