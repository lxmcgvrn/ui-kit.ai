"use client";

import type { ForwardedRef } from "react";
import type {
  ButtonProps as RACButtonProps,
  DisclosureGroupProps as RACDisclosureGroupProps,
  DisclosurePanelProps as RACDisclosurePanelProps,
  DisclosureProps as RACDisclosureProps,
} from "react-aria-components";

import { IconChevronRight } from "@tabler/icons-react";
import {
  composeRenderProps,
  Button as RACButton,
  Disclosure as RACDisclosure,
  DisclosureGroup as RACDisclosureGroup,
  DisclosurePanel as RACDisclosurePanel,
} from "react-aria-components";
import { tv } from "tailwind-variants";

import { mergeClassName } from "../../lib/merge-class-name";
import {
  collectionListItemStyles,
  collectionListStyles,
} from "../../styles/collection";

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
      className={mergeClassName(collectionListStyles(), className)}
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
      className={mergeClassName(disclosurePanelStyles(), className)}
    >
      {children}
    </RACDisclosurePanel>
  );
}
DisclosurePanel.displayName = "DisclosurePanel";

const disclosurePanelStyles = tv({
  base: [
    "ps-7.5 pe-2",
    "text-sm text-lo-contrast",
    // a closed panel takes no space
    "not-aria-hidden:pt-1 not-aria-hidden:pb-2",
  ],
});

/* -----------------------------------------------------------------------------
 * DisclosureButton
 * ---------------------------------------------------------------------------*/

export interface DisclosureButtonProps extends RACButtonProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLButtonElement>;
}

/**
 * {@linkcode DisclosureButton} expands and collapses a {@linkcode Disclosure}, with a chevron that turns with it.
 */
export function DisclosureButton({
  children,
  className,
  ...props
}: DisclosureButtonProps) {
  return (
    <RACButton
      {...props}
      className={composeRenderProps(
        className,
        (className, { isFocusVisible }) =>
          triggerStyles({ className, isFocusVisible }),
      )}
      slot="trigger"
    >
      {composeRenderProps(children, (children) => (
        <>
          <IconChevronRight aria-hidden className={chevronStyles()} />
          <span className={labelStyles()}>{children}</span>
        </>
      ))}
    </RACButton>
  );
}
DisclosureButton.displayName = "DisclosureButton";

const triggerStyles = tv({
  base: ["w-full", "text-start"],
  extend: collectionListItemStyles,
});

const chevronStyles = tv({
  base: [
    "transform-gpu duration-150 ease-out",
    "motion-safe:transition-transform",
    "in-aria-expanded:rotate-90",
  ],
});

const labelStyles = tv({
  base: [
    "flex-1",
    "py-1.25",
    "text-hi-contrast",
    "group-focus-visible/item:text-on-accent",
  ],
});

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
      className={mergeClassName("w-full", props.className)}
    />
  );
}
DisclosureGroup.displayName = "DisclosureGroup";
