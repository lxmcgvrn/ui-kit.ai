"use client";

import type { ForwardedRef } from "react";
import type {
  RadioButtonProps as RACRadioButtonProps,
  RadioFieldProps as RACRadioFieldProps,
  RadioGroupProps as RACRadioGroupProps,
} from "react-aria-components";

import {
  composeRenderProps,
  RadioButton as RACRadioButton,
  RadioField as RACRadioField,
  RadioGroup as RACRadioGroup,
} from "react-aria-components";
import { tv } from "tailwind-variants";

import type { Select } from "../select/select";

import { mergeClassName } from "../../lib/merge-class-name";
import {
  choiceBoxStyles,
  choiceButtonStyles,
  choiceFieldStyles,
} from "../../styles/choice";
import { AnimatedIcon } from "../animated-icon/animated-icon";

/* -----------------------------------------------------------------------------
 * RadioGroup
 * ---------------------------------------------------------------------------*/

export interface RadioGroupProps extends RACRadioGroupProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode RadioGroup} lets a user pick one option from a short list. For a longer one, use a {@linkcode Select} instead.
 *
 * @see https://react-aria.adobe.com/RadioGroup
 */
export function RadioGroup(props: RadioGroupProps) {
  return (
    <RACRadioGroup
      {...props}
      className={mergeClassName("group invalid:error", props.className)}
    />
  );
}
RadioGroup.displayName = "RadioGroup";

/* -----------------------------------------------------------------------------
 * RadioField
 * ---------------------------------------------------------------------------*/

export interface RadioFieldProps extends RACRadioFieldProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode RadioField} is one option of a {@linkcode RadioGroup}, with its description.
 */
export function RadioField(props: RadioFieldProps) {
  return (
    <RACRadioField
      {...props}
      className={mergeClassName(choiceFieldStyles(), props.className)}
    />
  );
}
RadioField.displayName = "RadioField";

/* -----------------------------------------------------------------------------
 * RadioButton
 * ---------------------------------------------------------------------------*/

export interface RadioButtonProps extends RACRadioButtonProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLLabelElement>;
}

/**
 * {@linkcode RadioButton} is the circle of a {@linkcode RadioField}, with its children as the label.
 */
export function RadioButton(props: RadioButtonProps) {
  return (
    <RACRadioButton
      {...props}
      className={mergeClassName(choiceButtonStyles(), props.className)}
    >
      {composeRenderProps(props.children, (children, { isSelected }) => (
        <>
          <div className={circleStyles({ isChecked: isSelected })}>
            <AnimatedIcon>
              {isSelected ? <span className={dotStyles()} /> : null}
            </AnimatedIcon>
          </div>
          {children}
        </>
      ))}
    </RACRadioButton>
  );
}
RadioButton.displayName = "RadioButton";

const circleStyles = tv({
  base: "rounded-full",
  extend: choiceBoxStyles,
});

const dotStyles = tv({
  base: [
    // layout
    "size-1.5",
    // shape
    "rounded-full",
    // color
    "bg-(--theme-default-text-on-accent)",
    // media
    "forced-colors:bg-[Highlight]",
  ],
});
