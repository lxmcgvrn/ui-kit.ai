"use client";

import type { ForwardedRef } from "react";
import type { SeparatorProps as RACSeparatorProps } from "react-aria-components";

import { Separator as RACSeparator } from "react-aria-components";
import { tv, twMerge } from "tailwind-variants";

export interface SeparatorProps extends RACSeparatorProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLElement>;
}

/**
 * {@linkcode Separator} draws a thin line between two groups of content, across a column or down a row.
 *
 * @see https://react-aria.adobe.com/Separator
 */
export function Separator(props: SeparatorProps) {
  return (
    <RACSeparator
      {...props}
      // It has no size of its own, so whichever way it stretches, only one of its borders shows.
      className={twMerge(separatorStyles(), props.className)}
    />
  );
}
Separator.displayName = "Separator";

const separatorStyles = tv({
  base: [
    "shrink-0 self-stretch",
    "border-0 border-s border-t",

    "border-lo-contrast",
  ],
});
