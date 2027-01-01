"use client";

import type { ForwardedRef } from "react";
import type {
  DropZoneProps as RACDropZoneProps,
  TextProps as RACTextProps,
} from "react-aria-components";

import {
  DropZone as RACDropZone,
  Text as RACText,
} from "react-aria-components";
import { tv, twMerge } from "tailwind-variants";

import type { FileTrigger } from "../file-trigger/file-trigger";

import { mergeClassName } from "../../lib/merge-class-name";

/* -----------------------------------------------------------------------------
 * DropZone
 * ---------------------------------------------------------------------------*/

export interface DropZoneProps extends RACDropZoneProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode DropZone} takes the files a user drops or pastes into it, or chooses with a {@linkcode FileTrigger} inside it.
 *
 * @see https://react-aria.adobe.com/DropZone
 */
export function DropZone(props: DropZoneProps) {
  return (
    <RACDropZone
      {...props}
      className={mergeClassName(dropZoneStyles(), props.className)}
    />
  );
}
DropZone.displayName = "DropZone";

const dropZoneStyles = tv({
  base: [
    // layout
    "flex w-full flex-col items-center justify-center gap-3",
    // spacing
    "p-6",
    // shape
    "rounded-sm border border-dashed",
    // color
    "text-lo-contrast border-md-contrast",
    // text
    "text-center text-balance",
    // motion
    "transition-colors ease-out",
    // focus
    "focus-ring",
    // drop-target
    "drop-target:border-hi-contrast drop-target:bg-tint-lo-contrast",
    "drop-target:forced-colors:border-[Highlight]",
    // disabled
    "disabled:cursor-not-allowed disabled:opacity-50",
  ],
});

/* -----------------------------------------------------------------------------
 * DropZoneLabel
 * ---------------------------------------------------------------------------*/

export interface DropZoneLabelProps extends RACTextProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLElement>;
}

/**
 * {@linkcode DropZoneLabel} says what to drop in a {@linkcode DropZone}, and names it for screen readers.
 */
export function DropZoneLabel(props: DropZoneLabelProps) {
  return (
    <RACText
      {...props}
      className={twMerge(
        "text-hi-contrast font-medium wrap-anywhere",
        props.className,
      )}
    />
  );
}
DropZoneLabel.displayName = "DropZoneLabel";
