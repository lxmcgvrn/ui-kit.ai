"use client";

import type { ForwardedRef } from "react";
import type { ToolbarProps as RACToolbarProps } from "react-aria-components";

import {
  Provider as RACProvider,
  SeparatorContext as RACSeparatorContext,
  ToggleButtonGroupContext as RACToggleButtonGroupContext,
  Toolbar as RACToolbar,
} from "react-aria-components";
import { tv } from "tailwind-variants";

import { mergeClassName } from "../../lib/merge-class-name";

export interface ToolbarProps extends RACToolbarProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode Toolbar} groups controls in a row or a column, and moves between them with the arrow keys.
 *
 * @see https://react-aria.adobe.com/Toolbar
 */
export function Toolbar({
  orientation = "horizontal",
  ...props
}: ToolbarProps) {
  return (
    <RACProvider
      values={[
        [RACToggleButtonGroupContext, { orientation }],
        [
          RACSeparatorContext,
          {
            orientation: orientation === "vertical" ? "horizontal" : "vertical",
          },
        ],
      ]}
    >
      <RACToolbar
        {...props}
        className={mergeClassName(
          toolbarStyles({ orientation }),
          props.className,
        )}
        orientation={orientation}
      />
    </RACProvider>
  );
}
Toolbar.displayName = "Toolbar";

const toolbarStyles = tv({
  base: ["flex items-center gap-1.5", "w-fit"],
  variants: {
    orientation: {
      horizontal: "flex-row",
      vertical: "flex-col",
    },
  },
});
