"use client";

import type { ForwardedRef, ReactNode } from "react";

import { Text as RACText } from "react-aria-components";
import { tv, twMerge } from "tailwind-variants";

import type { LabelProps } from "../label/label";

export interface DescriptionProps extends Omit<LabelProps, "ref"> {
  /**
   * The help text.
   */
  children?: ReactNode;
  /**
   * The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element.
   */
  className?: string;
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLElement>;
}

/**
 * {@linkcode Description} gives a field a line of help text, which screen readers read out along with the field.
 */
export function Description(props: DescriptionProps) {
  return (
    <RACText
      {...props}
      className={twMerge(descriptionStyles(), props.className)}
      slot="description"
    />
  );
}
Description.displayName = "Description";

const descriptionStyles = tv({
  base: [
    "w-fit",
    "block",
    // closer to the label of a choice, and lined up with it
    "ms-(--choice-indent,0) mt-(--choice-gap,--spacing(2))",
    "mb-1",
    "text-sm font-normal",
    "cursor-default",

    "text-lo-contrast",

    "group-invalid/field:error",
    "group-disabled/field:cursor-not-allowed",
    "group-disabled/field:opacity-50",
  ],
});
