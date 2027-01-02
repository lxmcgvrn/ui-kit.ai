"use client";

import type { ComponentProps, ForwardedRef, ReactNode } from "react";
import type {
  NavigationTreeHeaderProps as RACNavigationTreeHeaderProps,
  NavigationTreeItemProps as RACNavigationTreeItemProps,
  NavigationTreeProps as RACNavigationTreeProps,
  NavigationTreeSectionProps as RACNavigationTreeSectionProps,
} from "react-aria-components";

import { IconChevronRight } from "@tabler/icons-react";
import {
  composeRenderProps,
  Button as RACButton,
  Link as RACLink,
  NavigationTree as RACNavigationTree,
  NavigationTreeHeader as RACNavigationTreeHeader,
  NavigationTreeItem as RACNavigationTreeItem,
  NavigationTreeItemContent as RACNavigationTreeItemContent,
  NavigationTreeSection as RACNavigationTreeSection,
} from "react-aria-components";
import { tv, twMerge } from "tailwind-variants";

import { mergeClassName } from "../../lib/merge-class-name";
import {
  collectionHeaderStyles,
  collectionListItemStyles,
  collectionListItemTextStyles,
  collectionListStyles,
  collectionSectionStyles,
} from "../../styles/collection";

/* -----------------------------------------------------------------------------
 * NavigationTree
 * ---------------------------------------------------------------------------*/

export interface NavigationTreeProps<
  T extends object,
> extends RACNavigationTreeProps<T> {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode NavigationTree} is a sidebar's list of links, in sections or nested, with the current page marked.
 *
 * @see https://react-aria.adobe.com/NavigationTree
 */
export function NavigationTree<T extends object>(
  props: NavigationTreeProps<T>,
) {
  return (
    <RACNavigationTree
      {...props}
      className={mergeClassName(collectionListStyles(), props.className)}
    />
  );
}
NavigationTree.displayName = "NavigationTree";

/* -----------------------------------------------------------------------------
 * NavigationTreeSection
 * ---------------------------------------------------------------------------*/

export interface NavigationTreeSectionProps<
  T extends object,
> extends RACNavigationTreeSectionProps<T> {
  /**
   * The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element.
   */
  className?: string;
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode NavigationTreeSection} is a group of items that never folds, labeled by its {@linkcode NavigationTreeHeader}.
 */
export function NavigationTreeSection<T extends object>(
  props: NavigationTreeSectionProps<T>,
) {
  return (
    <RACNavigationTreeSection
      {...props}
      className={twMerge(collectionSectionStyles(), props.className)}
    />
  );
}
NavigationTreeSection.displayName = "NavigationTreeSection";

/* -----------------------------------------------------------------------------
 * NavigationTreeHeader
 * ---------------------------------------------------------------------------*/

export interface NavigationTreeHeaderProps extends RACNavigationTreeHeaderProps {
  /**
   * The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element.
   */
  className?: string;
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode NavigationTreeHeader} is the heading of a {@linkcode NavigationTreeSection}.
 */
export function NavigationTreeHeader(props: NavigationTreeHeaderProps) {
  return (
    <RACNavigationTreeHeader
      {...props}
      className={twMerge(collectionHeaderStyles(), props.className)}
    />
  );
}
NavigationTreeHeader.displayName = "NavigationTreeHeader";

/* -----------------------------------------------------------------------------
 * NavigationTreeItem
 * ---------------------------------------------------------------------------*/

export interface NavigationTreeItemProps<
  T extends object,
> extends RACNavigationTreeItemProps<T> {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode NavigationTreeItem} is a row of a {@linkcode NavigationTree}, which folds when it has items in it.
 */
export function NavigationTreeItem<T extends object>(
  props: NavigationTreeItemProps<T>,
) {
  return (
    <RACNavigationTreeItem
      {...props}
      className={composeRenderProps(
        props.className,
        (className, { isFocusVisible }) =>
          itemStyles({ className, isFocusVisible }),
      )}
    />
  );
}
NavigationTreeItem.displayName = "NavigationTreeItem";

const itemStyles = tv({
  base: [
    "pl-[calc((var(--tree-item-level)-1)*(--spacing(5.5))+(--spacing(2)))]",
    "data-current-ancestor:not-expanded:font-medium",
  ],
  extend: collectionListItemStyles,
  variants: {
    isFocusVisible: {
      false: [
        "has-pressed:bg-tint-md-contrast",
        // `has-pressed:` alone is weaker than a row's hover
        "hover:has-pressed:bg-tint-md-contrast",
        "current:has-pressed:bg-tint-md-contrast",
      ],
      true: "has-pressed:bg-accent-hi-contrast",
    },
  },
});

/* -----------------------------------------------------------------------------
 * NavigationTreeItemContent
 * ---------------------------------------------------------------------------*/

export interface NavigationTreeItemContentProps {
  /**
   * The row's {@linkcode NavigationTreeItemLink}, and any icon, count or button beside it.
   */
  children: ReactNode;
}

/**
 * {@linkcode NavigationTreeItemContent} is what a {@linkcode NavigationTreeItem} shows in its row, with a chevron if it folds.
 */
export function NavigationTreeItemContent({
  children,
}: NavigationTreeItemContentProps) {
  return (
    <RACNavigationTreeItemContent>
      {({ hasChildItems }) => (
        <>
          {children}
          {hasChildItems ? (
            <RACButton className={chevronButtonStyles()} slot="chevron">
              <IconChevronRight aria-hidden className={chevronStyles()} />
            </RACButton>
          ) : null}
        </>
      )}
    </RACNavigationTreeItemContent>
  );
}
NavigationTreeItemContent.displayName = "NavigationTreeItemContent";

const chevronButtonStyles = tv({
  base: [
    "svg-lh",
    "rounded-sm",
    "text-placeholder",
    "focus-ring",
    "group-focus-visible/item:text-on-accent",
  ],
});

const chevronStyles = tv({
  base: [
    "transform-gpu duration-150 ease-out",
    "motion-safe:transition-transform",
    "group-expanded/item:rotate-90",
  ],
});

/* -----------------------------------------------------------------------------
 * NavigationTreeItemLink
 * ---------------------------------------------------------------------------*/

export interface NavigationTreeItemLinkProps extends ComponentProps<
  typeof RACLink
> {}

/**
 * {@linkcode NavigationTreeItemLink} is a row's text, which links to the `href` of its {@linkcode NavigationTreeItem}, or folds it if it has none.
 */
export function NavigationTreeItemLink(props: NavigationTreeItemLinkProps) {
  return (
    <RACLink
      {...props}
      className={mergeClassName(linkStyles(), props.className)}
    />
  );
}
NavigationTreeItemLink.displayName = "NavigationTreeItemLink";

const linkStyles = tv({
  base: "cursor-default outline-0",
  extend: collectionListItemTextStyles,
});
