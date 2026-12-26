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
    "isolate flex w-fit",
    "border-md-contrast rounded-sm border shadow-xs",
    "disabled:border-lo-contrast",
    // The group draws the frame, so a button's border is only the line before it.
    "*:rounded-none *:border-0 *:border-inherit! *:bg-clip-padding *:shadow-none",
    // The focused button comes forward, so that its ring shows over the next one.
    "*:focus-visible:z-10",
  ],
  variants: {
    orientation: {
      horizontal:
        "*:not-first:border-s *:first:rounded-s-sm *:last:rounded-e-sm",
      vertical:
        "flex-col *:not-first:border-t *:first:rounded-t-sm *:last:rounded-b-sm",
    },
  },
});
