"use client";

import type { ForwardedRef } from "react";
import type {
  DialogProps as RACDialogProps,
  PopoverProps as RACPopoverProps,
} from "react-aria-components";

import {
  composeRenderProps,
  Dialog as RACDialog,
  OverlayArrow as RACOverlayArrow,
  Popover as RACPopover,
  PopoverContext as RACPopoverContext,
  useSlottedContext,
} from "react-aria-components";
import { tv, twMerge } from "tailwind-variants";

import type { Button } from "../button/button";

import { overlayArrowStyles, overlayStyles } from "../../styles/overlay";

/* -----------------------------------------------------------------------------
 * Popover
 * ---------------------------------------------------------------------------*/

export interface PopoverProps extends Omit<RACPopoverProps, "children"> {
  /**
   * The popover's content.
   */
  children: React.ReactNode;
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLElement>;
  /**
   * Whether to show an arrow that points at the trigger.
   */
  showArrow?: boolean;
}

/**
 * {@linkcode Popover} is an overlay positioned next to the element that opens it, such as a {@linkcode Button} or a
 * field.
 *
 * @see https://react-aria.adobe.com/Popover
 */
export function Popover({
  children,
  className,
  showArrow,
  ...props
}: PopoverProps) {
  const popoverContext = useSlottedContext(RACPopoverContext);
  const isSubmenu = popoverContext?.trigger === "SubmenuTrigger";
  let offset = showArrow === true ? 12 : 8;
  offset = isSubmenu ? offset - 6 : offset;
  return (
    <RACPopover
      offset={offset}
      {...props}
      className={composeRenderProps(className, (className, renderProps) =>
        popoverStyles({
          ...renderProps,
          className,
        }),
      )}
    >
      {(showArrow ?? false) && (
        <RACOverlayArrow className="group">
          <svg
            className={arrowStyles()}
            height={12}
            viewBox="0 0 12 12"
            width={12}
          >
            <path d="M0 0 L6 6 L12 0" />
          </svg>
        </RACOverlayArrow>
      )}
      {children}
    </RACPopover>
  );
}
Popover.displayName = "Popover";

const popoverStyles = tv({
  base: [
    "bg-base-raised text-hi-contrast border-lo-contrast border shadow-2xl",
    "forced-colors:bg-[Canvas]",
  ],
  extend: overlayStyles,
});

const arrowStyles = tv({
  base: "block fill-(--theme-default-bg-base-raised) stroke-(--theme-default-border-lo-contrast) stroke-1",
  extend: overlayArrowStyles,
});

/* -----------------------------------------------------------------------------
 * PopoverDialog
 * ---------------------------------------------------------------------------*/

export interface PopoverDialogProps extends RACDialogProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLElement>;
}

/**
 * {@linkcode PopoverDialog} is a dialog inside a {@linkcode Popover}.
 */
export function PopoverDialog(props: PopoverDialogProps) {
  return (
    <RACDialog
      {...props}
      className={twMerge("p-4 outline-0", props.className)}
    />
  );
}
PopoverDialog.displayName = "PopoverDialog";
