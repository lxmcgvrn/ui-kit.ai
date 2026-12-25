"use client";

import type { ForwardedRef } from "react";
import type { DropIndicatorProps as RACDropIndicatorProps } from "react-aria-components";

import { DropIndicator as RACDropIndicator } from "react-aria-components";

import type { GridList } from "../grid-list/grid-list";
import type { Table } from "../table/table";

import { mergeClassName } from "../../lib/merge-class-name";

export interface DropIndicatorProps extends RACDropIndicatorProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLElement>;
}

/**
 * {@linkcode DropIndicator} is the line that shows where a dragged row of a {@linkcode GridList} or {@linkcode Table} will land.
 *
 * @see https://react-aria.adobe.com/dnd
 */
export function DropIndicator(props: DropIndicatorProps) {
  return (
    <RACDropIndicator
      {...props}
      className={mergeClassName(
        "outline-focus drop-target:outline relative z-1 col-span-full",
        props.className,
      )}
    />
  );
}
DropIndicator.displayName = "DropIndicator";
