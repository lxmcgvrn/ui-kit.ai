"use client";

import type { ForwardedRef } from "react";
import type {
  ButtonProps as RACButtonProps,
  DisclosureGroupProps as RACDisclosureGroupProps,
  DisclosurePanelProps as RACDisclosurePanelProps,
  DisclosureProps as RACDisclosureProps,
} from "react-aria-components";

import { IconChevronDown, IconChevronRight } from "@tabler/icons-react";
import { useContext } from "react";
import {
  composeRenderProps,
  Button as RACButton,
  Disclosure as RACDisclosure,
  DisclosureGroup as RACDisclosureGroup,
  DisclosurePanel as RACDisclosurePanel,
  DisclosureStateContext as RACDisclosureStateContext,
} from "react-aria-components";
import { tv } from "tailwind-variants";

import { mergeClassName } from "../../lib/merge-class-name";
import {
  collectionFlexItemStyles,
  collectionStyles,
} from "../../styles/collection";
import { AnimatedIcon } from "../animated-icon/animated-icon";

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
      className={mergeClassName([collectionStyles(), "w-full"], className)}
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
    "text-lo-contrast text-sm",
    // lines its text up with the button's, which comes after a chevron
    "ps-7.5 pe-2",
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
 * {@linkcode DisclosureButton} expands and collapses a {@linkcode Disclosure}, with a chevron that shows which it is.
 */
export function DisclosureButton({
  children,
  className,
  ...props
}: DisclosureButtonProps) {
  const isExpanded = useContext(RACDisclosureStateContext)?.isExpanded ?? false;

  return (
    <RACButton
      {...props}
      className={mergeClassName(
        [collectionFlexItemStyles(), "w-full text-start"],
        className,
      )}
      slot="trigger"
    >
      {composeRenderProps(children, (children) => (
        <>
          <AnimatedIcon>
            {isExpanded ? (
              <IconChevronDown aria-hidden />
            ) : (
              <IconChevronRight aria-hidden />
            )}
          </AnimatedIcon>
          <span className="text-hi-contrast flex-1 py-1.25">{children}</span>
        </>
      ))}
    </RACButton>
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
      className={mergeClassName("w-full", props.className)}
    />
  );
}
DisclosureGroup.displayName = "DisclosureGroup";
