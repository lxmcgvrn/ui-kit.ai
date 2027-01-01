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
      className={mergeClassName(sliderStyles(), props.className)}
    />
  );
}
Slider.displayName = "Slider";

const sliderStyles = tv({
  base: [
    "orientation-vertical:flex orientation-vertical:w-fit orientation-vertical:flex-col orientation-vertical:items-center",
  ],
  extend: trackLayoutStyles,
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
      className={mergeClassName("group-disabled:opacity-50", props.className)}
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
      className={mergeClassName(sliderTrackStyles(), props.className)}
    >
      {composeRenderProps(props.children, (children = <SliderThumb />) => (
        <>
          <div className={grooveStyles()}>
            <RACSliderFill className={trackFillStyles()} />
          </div>
          {children}
        </>
      ))}
    </RACSliderTrack>
  );
}
SliderTrack.displayName = "SliderTrack";

// The track is a thumb shorter than its groove, so that a thumb stays inside it at either end.
const sliderTrackStyles = tv({
  base: [
    // layout
    "group/slider-track col-span-full flex items-center justify-center",
    // context
    "orientation-horizontal:mx-2 orientation-horizontal:h-4",
    "orientation-vertical:my-2 orientation-vertical:h-40 orientation-vertical:w-4",
    // disabled
    "disabled:opacity-50",
  ],
});

const grooveStyles = tv({
  base: [
    // layout
    "absolute",
    // context
    "group-orientation-horizontal/slider-track:-inset-x-2",
    "group-orientation-vertical/slider-track:-inset-y-2 group-orientation-vertical/slider-track:h-auto group-orientation-vertical/slider-track:w-1.5",
  ],
  extend: trackStyles,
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
      className={mergeClassName(thumbStyles(), props.className)}
    />
  );
}
SliderThumb.displayName = "SliderThumb";

const thumbStyles = tv({
  base: [
    // layout
    "size-4",
    // shape
    "rounded-full border-2 shadow-sm",
    // color
    "border-(--theme-default-bg-accent-lo-contrast) bg-(--theme-default-text-on-accent)",
    // motion
    "transition-colors ease-out",
    // context
    "group-orientation-horizontal/slider-track:top-1/2",
    "group-orientation-vertical/slider-track:left-1/2",
    // hover
    "hover:border-(--theme-default-bg-accent-md-contrast)",
    // focus
    "focus-ring",
    // dragging
    "dragging:border-(--theme-default-bg-accent-hi-contrast)",
  ],
});
