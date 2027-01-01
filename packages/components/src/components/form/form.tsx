"use client";

import type { ForwardedRef } from "react";
import type { FormProps as RACFormProps } from "react-aria-components";

import { Form as RACForm } from "react-aria-components";
import { twMerge } from "tailwind-variants";

export interface FormProps extends RACFormProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLFormElement>;
}

/**
 * {@linkcode Form} stacks fields, checks them with React Aria's validation, and focuses the first invalid one.
 *
 * @see https://react-aria.adobe.com/Form
 */
export function Form(props: FormProps) {
  return (
    <RACForm
      {...props}
      className={twMerge(
        "w-full",
        "flex flex-col items-start gap-4",
        props.className,
      )}
    />
  );
}
Form.displayName = "Form";
