"use client";

import type { ForwardedRef } from "react";
import type { MeterProps as RACMeterProps } from "react-aria-components";

import { composeRenderProps, Meter as RACMeter } from "react-aria-components";

import type { Intent } from "../../types/intent";
import type { ProgressBar } from "../progress-bar/progress-bar";

import { mergeClassName } from "../../lib/merge-class-name";
import { ValueTrack } from "../../lib/value-track";
import { trackLayoutStyles } from "../../styles/track";

export interface MeterProps extends RACMeterProps {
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
 * {@linkcode Meter} shows an amount in a known range, such as disk space. For a task, use {@linkcode ProgressBar}.
 *
 * @see https://react-aria.adobe.com/Meter
 */
export function Meter({ intent, ...props }: MeterProps) {
  return (
    <RACMeter
      {...props}
      className={mergeClassName([trackLayoutStyles(), intent], props.className)}
    >
      {composeRenderProps(props.children, (children, renderProps) => (
        <ValueTrack {...renderProps}>{children}</ValueTrack>
      ))}
    </RACMeter>
  );
}
Meter.displayName = "Meter";
