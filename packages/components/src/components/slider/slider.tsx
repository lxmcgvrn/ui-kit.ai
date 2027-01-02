"use client";

import type { ForwardedRef } from "react";
import type {
  SliderOutputProps as RACSliderOutputProps,
  SliderProps as RACSliderProps,
  SliderThumbProps as RACSliderThumbProps,
  SliderTrackProps as RACSliderTrackProps,
} from "react-aria-components";

import {
  composeRenderProps,
  Slider as RACSlider,
  SliderFill as RACSliderFill,
  SliderOutput as RACSliderOutput,
  SliderThumb as RACSliderThumb,
  SliderTrack as RACSliderTrack,
} from "react-aria-components";
import { tv } from "tailwind-variants";

import { mergeClassName } from "../../lib/merge-class-name";
import {
  trackFillStyles,
  trackLayoutStyles,
  trackStyles,
} from "../../styles/track";

/* -----------------------------------------------------------------------------
 * Slider
 * ---------------------------------------------------------------------------*/

export interface SliderProps<
  T extends number | number[] = number,
> extends RACSliderProps<T> {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode Slider} lets a user drag a thumb along a track to pick a number, or two thumbs to pick a range.
 *
 * @see https://react-aria.adobe.com/Slider
 */
export function Slider<T extends number | number[] = number>(
  props: SliderProps<T>,
) {
  return (
    <RACSlider
      {...props}
      className={composeRenderProps(
        props.className,
        (className, { orientation }) =>
          sliderStyles({ className, orientation }),
      )}
    />
  );
}
Slider.displayName = "Slider";

const sliderStyles = tv({
  extend: trackLayoutStyles,
  variants: {
    orientation: {
      horizontal: "grid",
      vertical: ["w-fit", "flex flex-col items-center"],
    },
  },
});

/* -----------------------------------------------------------------------------
 * SliderOutput
 * ---------------------------------------------------------------------------*/

export interface SliderOutputProps extends RACSliderOutputProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLOutputElement>;
}

/**
 * {@linkcode SliderOutput} shows the value of a {@linkcode Slider} as text, opposite its label.
 */
export function SliderOutput(props: SliderOutputProps) {
  return (
    <RACSliderOutput
      {...props}
      className={mergeClassName(
        "group-disabled/field:opacity-50",
        props.className,
      )}
    />
  );
}
SliderOutput.displayName = "SliderOutput";

/* -----------------------------------------------------------------------------
 * SliderTrack
 * ---------------------------------------------------------------------------*/

export interface SliderTrackProps extends RACSliderTrackProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode SliderTrack} is the line that the thumbs of a {@linkcode Slider} move along. It has one thumb by default.
 */
export function SliderTrack(props: SliderTrackProps) {
  return (
    <RACSliderTrack
      {...props}
      className={composeRenderProps(
        props.className,
        (className, { orientation }) =>
          sliderTrackStyles({ className, orientation }),
      )}
    >
      {composeRenderProps(
        props.children,
        (children = <SliderThumb />, { orientation }) => (
          <>
            <div className={grooveStyles({ orientation })}>
              <RACSliderFill className={trackFillStyles()} />
            </div>
            {children}
          </>
        ),
      )}
    </RACSliderTrack>
  );
}
SliderTrack.displayName = "SliderTrack";

// The track is a thumb shorter than its groove, so that a thumb stays inside it at either end.
const sliderTrackStyles = tv({
  base: [
    "col-span-full flex items-center justify-center",
    "disabled:opacity-50",
  ],
  variants: {
    orientation: {
      horizontal: ["h-4", "mx-2"],
      vertical: ["h-40 w-4", "my-2"],
    },
  },
});

const grooveStyles = tv({
  base: "absolute",
  extend: trackStyles,
  variants: {
    orientation: {
      horizontal: "-inset-x-2",
      vertical: ["-inset-y-2", "h-auto w-1.5"],
    },
  },
});

/* -----------------------------------------------------------------------------
 * SliderThumb
 * ---------------------------------------------------------------------------*/

export interface SliderThumbProps extends RACSliderThumbProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode SliderThumb} is the handle a user drags. Give each its `index` and an `aria-label` when there are several.
 */
export function SliderThumb(props: SliderThumbProps) {
  return (
    <RACSliderThumb
      {...props}
      className={composeRenderProps(props.className, (className, { state }) =>
        thumbStyles({ className, orientation: state.orientation }),
      )}
    />
  );
}
SliderThumb.displayName = "SliderThumb";

const thumbStyles = tv({
  base: [
    "size-4",
    "rounded-full border-2",
    "border-(--theme-default-bg-accent-lo-contrast)",
    "shadow-sm",
    "text-on-accent",
    "focus-ring",
    "duration-150 ease-out motion-safe:transition-colors",
    "bg-current",
    "hover:border-(--theme-default-bg-accent-md-contrast)",
    "dragging:border-(--theme-default-bg-accent-hi-contrast)",
  ],
  variants: {
    orientation: {
      horizontal: "top-1/2",
      vertical: "left-1/2",
    },
  },
});
