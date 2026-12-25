"use client";

import type { ForwardedRef } from "react";
import type {
  TokenFieldProps as RACTokenFieldProps,
  TokenFieldValue as RACTokenFieldValue,
  TokenInputProps as RACTokenInputProps,
  TokenProps as RACTokenProps,
} from "react-aria-components";

import {
  Token as RACToken,
  TokenField as RACTokenField,
  TokenInput as RACTokenInput,
} from "react-aria-components";
import { tv } from "tailwind-variants";

import { mergeClassName } from "../../lib/merge-class-name";
import { fieldControlStyles, fieldStyles } from "../../styles/field";

/* -----------------------------------------------------------------------------
 * TokenField
 * ---------------------------------------------------------------------------*/

export interface TokenFieldProps<
  T extends RACTokenFieldValue = RACTokenFieldValue,
> extends RACTokenFieldProps<T> {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode TokenField} lets a user write text with tokens in it, such as the people that a comment mentions.
 *
 * @see https://react-aria.adobe.com/TokenField
 */
export function TokenField<T extends RACTokenFieldValue = RACTokenFieldValue>(
  props: TokenFieldProps<T>,
) {
  return (
    <RACTokenField
      {...props}
      className={mergeClassName(fieldStyles(), props.className)}
    />
  );
}
TokenField.displayName = "TokenField";

/* -----------------------------------------------------------------------------
 * TokenInput
 * ---------------------------------------------------------------------------*/

export interface TokenInputProps<
  T extends RACTokenFieldValue = RACTokenFieldValue,
> extends RACTokenInputProps<T> {
  /**
   * Whether to hide the field's border, such as when it sits inside another bordered element.
   */
  isBorderless?: boolean;
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode TokenInput} is where a user types in a {@linkcode TokenField}. Its child is a function that renders each
 * token.
 */
export function TokenInput<T extends RACTokenFieldValue = RACTokenFieldValue>({
  isBorderless,
  ...props
}: TokenInputProps<T>) {
  return (
    <RACTokenInput
      {...props}
      className={mergeClassName(
        tokenInputStyles({ isBorderless }),
        props.className,
      )}
    />
  );
}
TokenInput.displayName = "TokenInput";

const tokenInputStyles = tv({
  base: "w-full aria-multiline:min-h-24",
  extend: fieldControlStyles,
});

/* -----------------------------------------------------------------------------
 * Token
 * ---------------------------------------------------------------------------*/

export interface TokenProps extends RACTokenProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLSpanElement>;
}

/**
 * {@linkcode Token} is one token in a {@linkcode TokenInput}, which a user selects, copies and deletes as a whole.
 */
export function Token(props: TokenProps) {
  return (
    <RACToken
      {...props}
      className={mergeClassName(tokenStyles(), props.className)}
    />
  );
}
Token.displayName = "Token";

const tokenStyles = tv({
  base: [
    "bg-tint-hi-contrast mx-0.5 rounded-sm px-1 py-px font-medium",
    "selected:bg-primary selected:text-accent",
  ],
});
