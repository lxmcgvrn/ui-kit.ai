"use client";

import type { ForwardedRef } from "react";
import type { NumberFieldProps as RACNumberFieldProps } from "react-aria-components";

import { IconMinus, IconPlus } from "@tabler/icons-react";
import { NumberField as RACNumberField } from "react-aria-components";

import { mergeClassName } from "../../lib/merge-class-name";
import { fieldStyles } from "../../styles/field";
import {
  FieldButton,
  type FieldButtonProps,
} from "../field-button/field-button";
import { Input } from "../input/input";

/* -----------------------------------------------------------------------------
 * NumberField
 * ---------------------------------------------------------------------------*/

export interface NumberFieldProps extends RACNumberFieldProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode NumberField} lets a user type a number, or step it up and down with buttons or the arrow keys.
 *
 * @see https://react-aria.adobe.com/NumberField
 */
export function NumberField({
  children = <Input />,
  ...props
}: NumberFieldProps) {
  return (
    <RACNumberField
      {...props}
      className={mergeClassName(
        [fieldStyles(), "tabular-nums"],
        props.className,
      )}
    >
      {children}
    </RACNumberField>
  );
}
NumberField.displayName = "NumberField";

/* -----------------------------------------------------------------------------
 * NumberFieldDecrementButton
 * ---------------------------------------------------------------------------*/

export interface NumberFieldDecrementButtonProps extends Omit<
  FieldButtonProps,
  "slot"
> {}

/**
 * {@linkcode NumberFieldDecrementButton} lowers a {@linkcode NumberField} by a step, and keeps going while a user holds it.
 */
export function NumberFieldDecrementButton(
  props: NumberFieldDecrementButtonProps,
) {
  return (
    <FieldButton {...props} slot="decrement">
      <IconMinus aria-hidden />
    </FieldButton>
  );
}
NumberFieldDecrementButton.displayName = "NumberFieldDecrementButton";

/* -----------------------------------------------------------------------------
 * NumberFieldIncrementButton
 * ---------------------------------------------------------------------------*/

export interface NumberFieldIncrementButtonProps extends Omit<
  FieldButtonProps,
  "slot"
> {}

/**
 * {@linkcode NumberFieldIncrementButton} raises a {@linkcode NumberField} by a step, and keeps going while a user holds it.
 */
export function NumberFieldIncrementButton(
  props: NumberFieldIncrementButtonProps,
) {
  return (
    <FieldButton {...props} slot="increment">
      <IconPlus aria-hidden />
    </FieldButton>
  );
}
NumberFieldIncrementButton.displayName = "NumberFieldIncrementButton";
