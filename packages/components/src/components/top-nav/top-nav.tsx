import type { HTMLProps, ReactNode } from "react";

import { twMerge } from "tailwind-variants";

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
      className={twMerge(
        sticky === true ? "sticky top-0 z-50" : "",
        "bg-base-raised/10 backdrop-blur-xs",
        "border-lo-contrast h-12 border-b",
        "flex items-center justify-between",
        "px-6 py-2",
        props.className,
      )}
    />
  );
}
TopNav.displayName = "TopNav";
