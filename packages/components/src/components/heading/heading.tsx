"use client";

import type { ForwardedRef, ReactNode } from "react";
import type { HeadingProps as RACHeadingProps } from "react-aria-components";

import { Heading as RACHeading } from "react-aria-components";
import { tv, twMerge } from "tailwind-variants";

export interface HeadingProps extends Omit<RACHeadingProps, "level"> {
  /**
   * The heading's text.
   */
  children?: ReactNode;
  /**
   * The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element.
   */
  className?: string;
  /**
   * The heading's level, from `h1` to `h6`.
   */
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLHeadingElement>;
}

/**
 * {@linkcode Heading} titles a section of a page, as an `h1` to an `h6`, in the library's title font and type scale.
 */
export function Heading({ level = 3, ...props }: HeadingProps) {
  return (
    <RACHeading
      {...props}
      className={twMerge(
        heading({ level }),
        "mb-4",

        "text-hi-contrast",
        props.className,
      )}
      level={level}
    />
  );
}
Heading.displayName = "Heading";

const heading = tv({
  variants: {
    level: {
      1: "text-3xl font-bold",
      2: "text-2xl font-bold",
      3: "text-xl font-semibold",
      4: "text-lg font-semibold",
      5: "text-base font-semibold",
      6: "text-base font-semibold",
    },
  },
});
