"use client";

import type { ForwardedRef } from "react";
import type {
  CheckboxButtonProps as RACCheckboxButtonProps,
  CheckboxFieldProps as RACCheckboxFieldProps,
} from "react-aria-components";

import { IconCheck, IconMinus } from "@tabler/icons-react";
import {
  composeRenderProps,
  CheckboxButton as RACCheckboxButton,
  CheckboxField as RACCheckboxField,
} from "react-aria-components";
import { tv } from "tailwind-variants";

import type { CheckboxGroup } from "../checkbox-group/checkbox-group";

import { mergeClassName } from "../../lib/merge-class-name";
import {
  choiceBoxStyles,
  choiceButtonStyles,
  choiceFieldStyles,
} from "../../styles/choice";
import { AnimatedIcon } from "../animated-icon/animated-icon";

/* -----------------------------------------------------------------------------
 * CheckboxField
 * ---------------------------------------------------------------------------*/

export interface CheckboxFieldProps extends RACCheckboxFieldProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode CheckboxField} lets a user turn an option on or off, on its own or as one of a {@linkcode CheckboxGroup}.
 *
 * @see https://react-aria.adobe.com/Checkbox
 */
export function CheckboxField(props: CheckboxFieldProps) {
  return (
    <RACCheckboxField
      {...props}
      className={mergeClassName(choiceFieldStyles(), props.className)}
    />
  );
}
CheckboxField.displayName = "CheckboxField";

/* -----------------------------------------------------------------------------
 * CheckboxButton
 * ---------------------------------------------------------------------------*/

export interface CheckboxButtonProps extends RACCheckboxButtonProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLLabelElement>;
}

/**
 * {@linkcode CheckboxButton} is the box of a {@linkcode CheckboxField}, with its children as the label.
 */
export function CheckboxButton(props: CheckboxButtonProps) {
  return (
    <RACCheckboxButton
      {...props}
      className={mergeClassName(choiceButtonStyles(), props.className)}
    >
      {composeRenderProps(
        props.children,
        (children, { isIndeterminate, isSelected }) => {
          const isChecked = isIndeterminate || isSelected;
          const Icon = isIndeterminate ? IconMinus : IconCheck;

          return (
            <>
              <div className={boxStyles({ isChecked })}>
                <AnimatedIcon className="text-hi-contrast">
                  {isChecked ? <Icon aria-hidden className="size-3" /> : null}
                </AnimatedIcon>
              </div>
              {children}
            </>
          );
        },
      )}
    </RACCheckboxButton>
  );
}
CheckboxButton.displayName = "CheckboxButton";

const boxStyles = tv({
  base: "rounded-sm",
  extend: choiceBoxStyles,
});
