"use client";

import type { ForwardedRef } from "react";
import type { ToggleButtonGroupProps as RACToggleButtonGroupProps } from "react-aria-components";

import {
  composeRenderProps,
  ToggleButtonGroup as RACToggleButtonGroup,
} from "react-aria-components";
import { tv } from "tailwind-variants";

import type { ToggleButton } from "../toggle-button/toggle-button";

export interface ToggleButtonGroupProps extends RACToggleButtonGroupProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode ToggleButtonGroup} joins several {@linkcode ToggleButton}s, and lets a user turn on one, or any number.
 *
 * @see https://react-aria.adobe.com/ToggleButtonGroup
 */
export function ToggleButtonGroup(props: ToggleButtonGroupProps) {
  return (
    <RACToggleButtonGroup
      {...props}
      className={composeRenderProps(
        props.className,
        (className, { orientation }) =>
          toggleButtonGroupStyles({ className, orientation }),
      )}
    />
  );
}
ToggleButtonGroup.displayName = "ToggleButtonGroup";

const toggleButtonGroupStyles = tv({
  base: [
    // layout
    "group/toggle-button-group isolate flex w-fit",
    // shape
    "rounded-sm border shadow-xs",
    // color
    "border-md-contrast",
    // disabled
    "disabled:border-lo-contrast",
  ],
  variants: {
    orientation: {
      horizontal: "",
      vertical: "flex-col",
    },
  },
});
