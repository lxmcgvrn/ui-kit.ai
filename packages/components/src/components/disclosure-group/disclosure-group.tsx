"use client";

import type { ForwardedRef } from "react";
import type { DisclosureGroupProps as RACDisclosureGroupProps } from "react-aria-components";

import { DisclosureGroup as RACDisclosureGroup } from "react-aria-components";

import type { Disclosure } from "../disclosure/disclosure";

import { mergeClassName } from "../../lib/merge-class-name";

export interface DisclosureGroupProps extends RACDisclosureGroupProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode DisclosureGroup} is an accordion: a stack of {@linkcode Disclosure}s that keeps only one open by default.
 *
 * @see https://react-aria.adobe.com/DisclosureGroup
 */
export function DisclosureGroup(props: DisclosureGroupProps) {
  return (
    <RACDisclosureGroup
      {...props}
      className={mergeClassName("w-full", props.className)}
    />
  );
}
DisclosureGroup.displayName = "DisclosureGroup";
