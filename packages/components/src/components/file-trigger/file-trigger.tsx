"use client";

import type { ForwardedRef } from "react";
import type { FileTriggerProps as RACFileTriggerProps } from "react-aria-components";

import { FileTrigger as RACFileTrigger } from "react-aria-components";

import type { Button } from "../button/button";
import type { Link } from "../link/link";

export interface FileTriggerProps extends RACFileTriggerProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLInputElement>;
}

/**
 * {@linkcode FileTrigger} opens the browser's file picker when a user presses the {@linkcode Button} or {@linkcode Link} inside it.
 *
 * @see https://react-aria.adobe.com/FileTrigger
 */
export function FileTrigger(props: FileTriggerProps) {
  return <RACFileTrigger {...props} />;
}
FileTrigger.displayName = "FileTrigger";
