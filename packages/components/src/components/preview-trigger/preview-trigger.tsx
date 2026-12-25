"use client";

import type { PreviewTriggerProps as RACPreviewTriggerProps } from "react-aria-components";

import { PreviewTrigger as RACPreviewTrigger } from "react-aria-components";

import type { Link } from "../link/link";
import type { Popover } from "../popover/popover";

export interface PreviewTriggerProps extends RACPreviewTriggerProps {}

/**
 * {@linkcode PreviewTrigger} opens a {@linkcode Popover} when a user hovers over or focuses a {@linkcode Link}, to preview it.
 *
 * @see https://react-aria.adobe.com/PreviewTrigger
 */
export function PreviewTrigger(props: PreviewTriggerProps) {
  return (
    <RACPreviewTrigger
      {...props}
      // React Aria's `isDisabled` stops hover and touch, but not keyboard focus
      isOpen={props.isDisabled === true ? false : props.isOpen}
    />
  );
}
PreviewTrigger.displayName = "PreviewTrigger";
