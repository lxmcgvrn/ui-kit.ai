"use client";

import type { ForwardedRef } from "react";
import type {
  DisclosureGroupProps as RACDisclosureGroupProps,
  DisclosurePanelProps as RACDisclosurePanelProps,
  DisclosureProps as RACDisclosureProps,
} from "react-aria-components";

import { IconChevronRight } from "@tabler/icons-react";
import {
  Disclosure as RACDisclosure,
  DisclosureGroup as RACDisclosureGroup,
  DisclosurePanel as RACDisclosurePanel,
} from "react-aria-components";

import { mergeClassName } from "../../lib/merge-class-name";
import { Button, type ButtonProps } from "../button/button";

/* -----------------------------------------------------------------------------
 * Disclosure
 * ---------------------------------------------------------------------------*/

export interface DisclosureProps extends RACDisclosureProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode Disclosure} is a section of content that expands and collapses when a user presses its button.
 *
 * @see https://react-aria.adobe.com/Disclosure
 */
export function Disclosure({ children, className, ...props }: DisclosureProps) {
  return (
    <RACDisclosure
      {...props}
      className={mergeClassName("group flex w-full flex-col", className)}
    >
      {children}
    </RACDisclosure>
  );
}
Disclosure.displayName = "Disclosure";

/* -----------------------------------------------------------------------------
 * DisclosurePanel
 * ---------------------------------------------------------------------------*/

export interface DisclosurePanelProps extends RACDisclosurePanelProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode DisclosurePanel} holds the content of a {@linkcode Disclosure}, shown while it's expanded.
 */
export function DisclosurePanel({
  children,
  className,
  ...props
}: DisclosurePanelProps) {
  return (
    <RACDisclosurePanel
      {...props}
      className={mergeClassName(
        // lines its text up with the button's, which comes after a chevron
        "group-expanded:py-2 ps-8.25 pe-4 text-sm",
        className,
      )}
    >
      {children}
    </RACDisclosurePanel>
  );
}
DisclosurePanel.displayName = "DisclosurePanel";

/* -----------------------------------------------------------------------------
 * DisclosureButton
 * ---------------------------------------------------------------------------*/

export interface DisclosureButtonProps extends ButtonProps {}

/**
 * {@linkcode DisclosureButton} expands and collapses a {@linkcode Disclosure}, with a chevron that turns with it.
 */
export function DisclosureButton({
  children,
  className,
  variant = "tertiary",
  ...props
}: DisclosureButtonProps) {
  return (
    <Button
      {...props}
      className={mergeClassName("w-full justify-start", className)}
      slot="trigger"
      slotLeft={
        <IconChevronRight
          aria-hidden
          className="group-expanded:rotate-90 transition-transform ease-out"
        />
      }
      variant={variant}
    >
      {children}
    </Button>
  );
}
DisclosureButton.displayName = "DisclosureButton";

/* -----------------------------------------------------------------------------
 * DisclosureGroup
 * ---------------------------------------------------------------------------*/

export interface DisclosureGroupProps extends RACDisclosureGroupProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode DisclosureGroup} stacks several {@linkcode Disclosure}s, and keeps only one open at a time by default.
 *
 * @see https://react-aria.adobe.com/DisclosureGroup
 */
export function DisclosureGroup(props: DisclosureGroupProps) {
  return (
    <RACDisclosureGroup
      {...props}
      className={mergeClassName("flex w-full flex-col gap-1", props.className)}
    />
  );
}
DisclosureGroup.displayName = "DisclosureGroup";
