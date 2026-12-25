"use client";

import type { ForwardedRef } from "react";
import type {
  SheetContentProps as RACSheetContentProps,
  SheetOverlayProps as RACSheetOverlayProps,
  SheetTriggerProps as RACSheetTriggerProps,
} from "react-aria-components";

import {
  composeRenderProps,
  Sheet as RACSheet,
  SheetContent as RACSheetContent,
  SheetOverlay as RACSheetOverlay,
  SheetTrigger as RACSheetTrigger,
} from "react-aria-components";
import { tv, twMerge } from "tailwind-variants";

import type { Dialog, DialogContent, DialogHeader } from "../dialog/dialog";

/* -----------------------------------------------------------------------------
 * Sheet
 * ---------------------------------------------------------------------------*/

export interface SheetProps extends RACSheetOverlayProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode Sheet} slides over the page from an edge of the screen, and closes when a user swipes it away.
 *
 * @see https://react-aria.adobe.com/Sheet
 */
export function Sheet({
  children,
  className,
  ref,
  style,
  ...props
}: SheetProps) {
  return (
    <RACSheetOverlay {...props} className="z-50">
      <RACSheet
        className={composeRenderProps(className, (className, { position }) =>
          sheetStyles({ className, position }),
        )}
        overscrollPadding
        ref={ref}
        style={style}
      >
        {composeRenderProps(children, (children, { position }) => (
          <>
            {position === "bottom" && <div className={handleStyles()} />}
            {children}
          </>
        ))}
      </RACSheet>
    </RACSheetOverlay>
  );
}
Sheet.displayName = "Sheet";

const sheetStyles = tv({
  base: [
    "bg-base-raised border-lo-contrast flex flex-col rounded-lg border shadow-2xl",
    "forced-colors:bg-[Canvas]",
    // React Aria pads the sheet past the edge of the screen, for when a user swipes too far
    "box-content",
  ],
  variants: {
    position: {
      bottom: "max-h-9/10 w-full max-w-xl",
      center: "max-h-9/10 w-96 max-w-9/10",
      left: "h-full w-96 max-w-9/10",
      right: "h-full w-96 max-w-9/10",
      top: "max-h-9/10 w-full max-w-xl",
    },
  },
});

const handleStyles = tv({
  base: "bg-tint-hi-contrast absolute inset-x-0 top-1.5 mx-auto h-1 w-10 rounded-full",
});

/* -----------------------------------------------------------------------------
 * SheetTrigger
 * ---------------------------------------------------------------------------*/

export interface SheetTriggerProps extends RACSheetTriggerProps {}

/**
 * {@linkcode SheetTrigger} opens a {@linkcode Sheet} when its trigger is pressed.
 */
export function SheetTrigger(props: SheetTriggerProps) {
  return <RACSheetTrigger {...props} />;
}
SheetTrigger.displayName = "SheetTrigger";

/* -----------------------------------------------------------------------------
 * SheetDialog
 * ---------------------------------------------------------------------------*/

export interface SheetDialogProps extends RACSheetContentProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode SheetDialog} is the dialog inside a {@linkcode Sheet}. It takes the same parts as a {@linkcode Dialog}, such
 * as {@linkcode DialogHeader} and {@linkcode DialogContent}.
 */
export function SheetDialog(props: SheetDialogProps) {
  return (
    <RACSheetContent
      {...props}
      className={twMerge(
        "group/dialog text-lo-contrast flex min-h-0 flex-col outline-0",
        props.className,
      )}
    />
  );
}
SheetDialog.displayName = "SheetDialog";
