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

// The focused button comes forward, so that its ring shows over the next one.
const toggleButtonGroupStyles = tv({
  base: "isolate flex w-fit *:rounded-none *:focus-visible:z-10",
  variants: {
    orientation: {
      horizontal:
        "*:not-first:border-s-0 *:first:rounded-s-sm *:last:rounded-e-sm",
      vertical:
        "flex-col *:not-first:border-t-0 *:first:rounded-t-sm *:last:rounded-b-sm",
    },
  },
});
