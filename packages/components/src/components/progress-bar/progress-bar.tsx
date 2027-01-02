"use client";

import type { ForwardedRef } from "react";
import type { ProgressBarProps as RACProgressBarProps } from "react-aria-components";

import {
  composeRenderProps,
  ProgressBar as RACProgressBar,
} from "react-aria-components";
import { tv } from "tailwind-variants";

import type { Intent } from "../../types/intent";

import { mergeClassName } from "../../lib/merge-class-name";
import { ValueTrack } from "../../lib/value-track";
import { intentStyles } from "../../styles/intent";
import { trackLayoutStyles } from "../../styles/track";

/* -----------------------------------------------------------------------------
 * ProgressBar
 * ---------------------------------------------------------------------------*/

export interface ProgressBarProps extends RACProgressBarProps {
  /**
   * The [intent](https://ui-kit.ai/docs/getting-started/theme#intent-api) to express, which restyles the element in its semantic color.
   */
  intent?: Intent;
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode ProgressBar} shows how much of a task is done, such as an upload, or just that it is under way.
 *
 * @see https://react-aria.adobe.com/ProgressBar
 */
export function ProgressBar({ intent, ...props }: ProgressBarProps) {
  return (
    <RACProgressBar
      {...props}
      className={mergeClassName(trackLayoutStyles({ intent }), props.className)}
    >
      {composeRenderProps(props.children, (children, renderProps) => (
        <ValueTrack {...renderProps}>{children}</ValueTrack>
      ))}
    </RACProgressBar>
  );
}
ProgressBar.displayName = "ProgressBar";

/* -----------------------------------------------------------------------------
 * ProgressCircle
 * ---------------------------------------------------------------------------*/

export interface ProgressCircleProps extends Omit<
  ProgressBarProps,
  "children"
> {}

/**
 * {@linkcode ProgressCircle} is a {@linkcode ProgressBar} for a small space, such as a list row. Give it an `aria-label`.
 */
export function ProgressCircle({ intent, ...props }: ProgressCircleProps) {
  return (
    <RACProgressBar
      {...props}
      className={mergeClassName(
        progressCircleStyles({ intent }),
        props.className,
      )}
    >
      {({ isIndeterminate, percentage = 25 }) => (
        <svg
          aria-hidden
          className={circleStyles({ isIndeterminate })}
          viewBox="0 0 24 24"
        >
          <circle
            className="stroke-(--theme-default-bg-tint-hi-contrast)"
            cx={12}
            cy={12}
            r={10}
          />
          <circle
            className="stroke-(--theme-default-bg-accent-lo-contrast)"
            cx={12}
            cy={12}
            pathLength={100}
            r={10}
            strokeDasharray={`${percentage} 100`}
          />
        </svg>
      )}
    </RACProgressBar>
  );
}
ProgressCircle.displayName = "ProgressCircle";

const progressCircleStyles = tv({ base: "size-6", extend: intentStyles });

const circleStyles = tv({
  base: ["size-full", "fill-none stroke-3"],
  variants: {
    isIndeterminate: {
      false: "-rotate-90",
      true: "animate-spin",
    },
  },
});
