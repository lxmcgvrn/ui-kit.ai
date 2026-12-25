"use client";

import type {
  TooltipProps as RACTooltipProps,
  TooltipTriggerComponentProps as RACTooltipTriggerProps,
} from "react-aria-components";

import { IconInfoCircle } from "@tabler/icons-react";
import { type ComponentProps, type ForwardedRef, type ReactNode } from "react";
import {
  composeRenderProps,
  OverlayArrow as RACOverlayArrow,
  Tooltip as RACTooltip,
  TooltipTrigger as RACTooltipTrigger,
} from "react-aria-components";
import { tv } from "tailwind-variants";

import { mergeClassName } from "../../lib/merge-class-name";
import { overlayArrowStyles, overlayStyles } from "../../styles/overlay";
import { Button } from "../button/button";

/* -----------------------------------------------------------------------------
 * Tooltip
 * ---------------------------------------------------------------------------*/

export interface TooltipProps extends Omit<RACTooltipProps, "children"> {
  /**
   * The tooltip's content.
   */
  children: React.ReactNode;
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode Tooltip} shows a short description of an element while a user hovers over it or has it focused.
 *
 * @see https://react-aria.adobe.com/Tooltip
 */
export function Tooltip({ children, ...props }: TooltipProps) {
  return (
    <RACTooltip
      {...props}
      className={composeRenderProps(props.className, (className, renderProps) =>
        tooltipStyles({
          ...renderProps,
          className,
        }),
      )}
      offset={10}
    >
      <RACOverlayArrow>
        <svg className={arrowStyles()} height={8} viewBox="0 0 8 8" width={8}>
          <path d="M0 0 L4 4 L8 0" />
        </svg>
      </RACOverlayArrow>

      {children}
    </RACTooltip>
  );
}
Tooltip.displayName = "Tooltip";

const tooltipStyles = tv({
  base: [
    "group inline-flex items-center gap-1 px-2 py-1 text-sm drop-shadow-sm",
    "bg-(--theme-default-text-hi-contrast) text-(--theme-default-bg-base-raised)",
  ],
  extend: overlayStyles,
});

const arrowStyles = tv({
  base: "fill-(--theme-default-text-hi-contrast)",
  extend: overlayArrowStyles,
});

/* -----------------------------------------------------------------------------
 * TooltipInfoButton
 * ---------------------------------------------------------------------------*/

export interface TooltipInfoButtonProps extends Omit<
  ComponentProps<typeof Button>,
  "children" | "isIcon" | "variant"
> {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLButtonElement>;
}

/**
 * {@linkcode TooltipInfoButton} is an info icon button that shows a {@linkcode Tooltip}.
 */
export function TooltipInfoButton({ ref, ...props }: TooltipInfoButtonProps) {
  return (
    <Button
      aria-label="More information"
      slot={null} // Don't inherit default Button behavior from a field.
      {...props}
      className={mergeClassName("px-1 py-px", props.className)}
      isIcon
      ref={ref}
      variant="tertiary"
    >
      <IconInfoCircle aria-hidden />
    </Button>
  );
}
TooltipInfoButton.displayName = "TooltipInfoButton";

/* -----------------------------------------------------------------------------
 * TooltipTrigger
 * ---------------------------------------------------------------------------*/

export interface TooltipTriggerProps extends RACTooltipTriggerProps {
  /**
   * The element that shows the tooltip, and the tooltip.
   */
  children: ReactNode;
}

/**
 * {@linkcode TooltipTrigger} shows a {@linkcode Tooltip} while a user hovers over or focuses its trigger, and positions
 * it next to the trigger.
 */
export function TooltipTrigger({ delay = 0, ...props }: TooltipTriggerProps) {
  return <RACTooltipTrigger {...props} delay={delay} />;
}
TooltipTrigger.displayName = "TooltipTrigger";
