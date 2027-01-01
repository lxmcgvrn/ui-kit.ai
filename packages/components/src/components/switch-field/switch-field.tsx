"use client";

import type { ForwardedRef } from "react";
import type {
  SwitchButtonProps as RACSwitchButtonProps,
  SwitchFieldProps as RACSwitchFieldProps,
} from "react-aria-components";

import {
  composeRenderProps,
  SwitchButton as RACSwitchButton,
  SwitchField as RACSwitchField,
} from "react-aria-components";
import { tv } from "tailwind-variants";

import type { CheckboxField } from "../checkbox-field/checkbox-field";

import { mergeClassName } from "../../lib/merge-class-name";
import {
  choiceBoxStyles,
  choiceButtonStyles,
  choiceFieldStyles,
} from "../../styles/choice";

/* -----------------------------------------------------------------------------
 * SwitchField
 * ---------------------------------------------------------------------------*/

export interface SwitchFieldProps extends RACSwitchFieldProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode SwitchField} turns a setting on or off at once. In a form that is submitted, use {@linkcode CheckboxField}.
 *
 * @see https://react-aria.adobe.com/Switch
 */
export function SwitchField(props: SwitchFieldProps) {
  return (
    <RACSwitchField
      {...props}
      className={mergeClassName(fieldStyles(), props.className)}
    />
  );
}
SwitchField.displayName = "SwitchField";

const fieldStyles = tv({
  base: "[--choice-indent:--spacing(10)]",
  extend: choiceFieldStyles,
});

/* -----------------------------------------------------------------------------
 * SwitchButton
 * ---------------------------------------------------------------------------*/

export interface SwitchButtonProps extends RACSwitchButtonProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLLabelElement>;
}

/**
 * {@linkcode SwitchButton} is the switch of a {@linkcode SwitchField}, with its children as the label.
 */
export function SwitchButton(props: SwitchButtonProps) {
  return (
    <RACSwitchButton
      {...props}
      className={mergeClassName(choiceButtonStyles(), props.className)}
    >
      {composeRenderProps(props.children, (children, { isSelected }) => (
        <>
          <div className={trackStyles({ isChecked: isSelected })}>
            <div className={thumbStyles()} />
          </div>
          {children}
        </>
      ))}
    </RACSwitchButton>
  );
}
SwitchButton.displayName = "SwitchButton";

const trackStyles = tv({
  base: "w-7 justify-start rounded-full px-px",
  extend: choiceBoxStyles,
});

const thumbStyles = tv({
  base: [
    // layout
    "size-3",
    // shape
    "rounded-full",
    // color
    "bg-(--theme-default-text-lo-contrast)",
    // motion
    "transition duration-150 ease-out",
    // media
    "forced-colors:bg-[ButtonText]",
    // selected
    "group-selected:bg-(--theme-default-text-on-accent) group-selected:translate-x-3",
    "rtl:group-selected:-translate-x-3",
  ],
});
