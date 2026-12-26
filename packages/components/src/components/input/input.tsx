"use client";

import type { ForwardedRef, ReactNode } from "react";
import type { InputProps as RACInputProps } from "react-aria-components";

import { Input as RACInput } from "react-aria-components";
import { tv, twMerge } from "tailwind-variants";

import type { TextField } from "../text-field/text-field";

import { mergeClassName } from "../../lib/merge-class-name";
import { fieldVariants } from "../../styles/field-variants";

export interface InputProps extends RACInputProps {
  /**
   * An icon shown at the start of the input.
   */
  icon?: ReactNode;
  /**
   * Whether to hide the field's border, such as when it sits inside another bordered element.
   */
  isBorderless?: boolean;
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLInputElement>;
}

/**
 * {@linkcode Input} is the text box inside a field, such as a {@linkcode TextField}, with an optional icon at the start
 * of it.
 */
export const Input = ({ icon, isBorderless, ref, ...props }: InputProps) => {
  return (
    <div className="relative inline-flex w-full items-center">
      {icon != null ? (
        <div
          className={twMerge(
            "text-placeholder text-sm",
            // as far inside the border as it is from the top and bottom
            "absolute inset-y-0 left-2.25 in-data-field-group:left-2",
            "flex items-center",
            "pointer-events-none",
            "svg-lh",
          )}
        >
          {icon}
        </div>
      ) : null}
      <RACInput
        {...props}
        className={mergeClassName(
          inputStyles({
            hasIcon: Boolean(icon),
            isBorderless,
          }),
          props.className,
        )}
        ref={ref}
      />
    </div>
  );
};
Input.displayName = "Input";

const inputStyles = tv({
  base: [
    "w-full",
    // A search input draws its own clear button, as a FieldButton.
    "[&::-webkit-search-cancel-button]:appearance-none",
    "[&::-webkit-search-decoration]:appearance-none",
  ],
  extend: fieldVariants,
  variants: {
    hasIcon: {
      false: "",
      true: "pl-7.5",
    },
  },
});
