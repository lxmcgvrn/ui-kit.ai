"use client";

import type { ForwardedRef } from "react";
import type {
  ProgressListItemProps as RACProgressListItemProps,
  ProgressListProps as RACProgressListProps,
} from "react-aria-components";

import {
  composeRenderProps,
  ProgressList as RACProgressList,
  ProgressListItem as RACProgressListItem,
  ProgressListItemContent as RACProgressListItemContent,
} from "react-aria-components";
import { twMerge } from "tailwind-variants";

import { mergeClassName } from "../../lib/merge-class-name";
import { StepMarker } from "../../lib/step-marker";
import { stepListStyles, stepStyles } from "../../styles/step";

/* -----------------------------------------------------------------------------
 * ProgressList
 * ---------------------------------------------------------------------------*/

export interface ProgressListProps<
  T extends object,
> extends RACProgressListProps<T> {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLOListElement>;
}

/**
 * {@linkcode ProgressList} shows the steps of a process, and marks the ones that a user has completed.
 *
 * @see https://react-aria.adobe.com/ProgressList
 */
export function ProgressList<T extends object>(props: ProgressListProps<T>) {
  return (
    <RACProgressList
      {...props}
      className={twMerge(stepListStyles(), "w-full", props.className)}
    />
  );
}
ProgressList.displayName = "ProgressList";

/* -----------------------------------------------------------------------------
 * ProgressListItem
 * ---------------------------------------------------------------------------*/

export interface ProgressListItemProps extends RACProgressListItemProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLLIElement>;
}

/**
 * {@linkcode ProgressListItem} is one step of a {@linkcode ProgressList}, after its number or a checkmark.
 */
export function ProgressListItem(props: ProgressListItemProps) {
  return (
    <RACProgressListItem
      {...props}
      className={mergeClassName(stepStyles(), props.className)}
    >
      {composeRenderProps(
        props.children,
        (children, { isCompleted, stepNumber }) => (
          <RACProgressListItemContent className="flex gap-2">
            <StepMarker isCompleted={isCompleted} stepNumber={stepNumber} />
            {children}
          </RACProgressListItemContent>
        ),
      )}
    </RACProgressListItem>
  );
}
ProgressListItem.displayName = "ProgressListItem";
