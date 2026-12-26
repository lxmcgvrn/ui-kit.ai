"use client";

import type { ForwardedRef } from "react";
import type { ToggleButtonProps as RACToggleButtonProps } from "react-aria-components";

import { ToggleButton as RACToggleButton } from "react-aria-components";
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
  return (
    <RACToggleButton
      {...props}
      className={mergeClassName(
        toggleButtonStyles({ isIcon, variant }),
        props.className,
      )}
    />
  );
}
ToggleButton.displayName = "ToggleButton";

const toggleButtonStyles = tv({
  base: [
    "selected:bg-tint-md-contrast selected:text-hi-contrast",
    "selected:pressed:bg-tint-hi-contrast",
    "selected:forced-colors:bg-[Highlight] selected:forced-colors:text-[HighlightText]",
  ],
  extend: buttonStyles,
});
