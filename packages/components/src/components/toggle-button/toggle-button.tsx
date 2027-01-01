"use client";

import type { ForwardedRef } from "react";
import type { ToggleButtonProps as RACToggleButtonProps } from "react-aria-components";

import { useContext } from "react";
import {
  ToggleButton as RACToggleButton,
  ToggleGroupStateContext as RACToggleGroupStateContext,
} from "react-aria-components";
import { tv } from "tailwind-variants";

import type { ButtonProps } from "../button/button";

import { mergeClassName } from "../../lib/merge-class-name";
import { buttonStyles } from "../../styles/button";

export interface ToggleButtonProps
  extends Pick<ButtonProps, "isIcon">, RACToggleButtonProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLButtonElement>;
  /**
   * How prominent the button is: `secondary` has a border, and `tertiary` has none, such as in a toolbar.
   */
  variant?: Exclude<ButtonProps["variant"], "primary">;
}

/**
 * {@linkcode ToggleButton} turns something on or off, such as bold text, and stays pressed in while it is on.
 *
 * @see https://react-aria.adobe.com/ToggleButton
 */
export function ToggleButton({
  isIcon = false,
  variant = "secondary",
  ...props
}: ToggleButtonProps) {
  const isInGroup = useContext(RACToggleGroupStateContext) !== null;

  return (
    <RACToggleButton
      {...props}
      className={mergeClassName(
        toggleButtonStyles({
          className: isInGroup ? groupedStyles() : undefined,
          isIcon,
          variant,
        }),
        props.className,
      )}
    />
  );
}
ToggleButton.displayName = "ToggleButton";

const toggleButtonStyles = tv({
  base: [
    "selected:bg-tint-md-contrast selected:text-hi-contrast",
    "selected:forced-colors:bg-[Highlight] selected:forced-colors:text-[HighlightText]",
    "selected:pressed:bg-tint-hi-contrast",
  ],
  extend: buttonStyles,
});

/**
 * A button in a `ToggleButtonGroup`, which draws the frame around them all.
 */
const groupedStyles = tv({
  base: [
    // shape
    // its border is only the line before it
    "rounded-none border-0 border-inherit! bg-clip-padding shadow-none",
    // context
    "group-orientation-horizontal/toggle-button-group:not-first:border-s",
    "group-orientation-horizontal/toggle-button-group:first:rounded-s-sm",
    "group-orientation-horizontal/toggle-button-group:last:rounded-e-sm",
    "group-orientation-vertical/toggle-button-group:not-first:border-t",
    "group-orientation-vertical/toggle-button-group:first:rounded-t-sm",
    "group-orientation-vertical/toggle-button-group:last:rounded-b-sm",
    // focus
    // it comes forward when focused, so that its ring shows over the next one
    "focus-visible:z-10",
  ],
});
