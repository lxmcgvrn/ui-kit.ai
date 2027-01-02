"use client";

import type { ComponentProps, ForwardedRef, ReactNode } from "react";
import type {
  GridListItemProps as RACGridListItemProps,
  GridListProps as RACGridListProps,
  GridListSectionProps as RACGridListSectionProps,
} from "react-aria-components";

import {
  composeRenderProps,
  GridList as RACGridList,
  GridListHeader as RACGridListHeader,
  GridListItem as RACGridListItem,
  GridListSection as RACGridListSection,
} from "react-aria-components";
import { twMerge } from "tailwind-variants";

import type { ListBox } from "../list-box/list-box";

import { mergeClassName } from "../../lib/merge-class-name";
import {
  collectionHeaderStyles,
  collectionListItemStyles,
  collectionListItemTextStyles,
  collectionListStyles,
  collectionSectionStyles,
} from "../../styles/collection";
import {
  CheckboxButton,
  CheckboxField,
} from "../checkbox-field/checkbox-field";

/* -----------------------------------------------------------------------------
 * GridList
 * ---------------------------------------------------------------------------*/

export interface GridListProps<T extends object> extends RACGridListProps<T> {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode GridList} is a list of rows like a {@linkcode ListBox}, but each row can also hold buttons and other controls.
 *
 * @see https://react-aria.adobe.com/GridList
 */
export function GridList<T extends object>(props: GridListProps<T>) {
  return (
    <RACGridList
      {...props}
      className={mergeClassName(collectionListStyles(), props.className)}
    />
  );
}
GridList.displayName = "GridList";

/* -----------------------------------------------------------------------------
 * GridListSection
 * ---------------------------------------------------------------------------*/

export interface GridListSectionProps<
  T extends object,
> extends RACGridListSectionProps<T> {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode GridListSection} is a group of rows, labeled by its {@linkcode GridListHeader}.
 */
export function GridListSection<T extends object>(
  props: GridListSectionProps<T>,
) {
  return (
    <RACGridListSection
      {...props}
      className={twMerge(collectionSectionStyles(), props.className)}
    />
  );
}
GridListSection.displayName = "GridListSection";

/* -----------------------------------------------------------------------------
 * GridListHeader
 * ---------------------------------------------------------------------------*/

export interface GridListHeaderProps extends ComponentProps<
  typeof RACGridListHeader
> {
  /**
   * The text of the heading.
   */
  children?: ReactNode;
  /**
   * The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element.
   */
  className?: string;
}

/**
 * {@linkcode GridListHeader} is the heading of a {@linkcode GridListSection}.
 */
export function GridListHeader(props: GridListHeaderProps) {
  return (
    <RACGridListHeader
      {...props}
      className={twMerge(collectionHeaderStyles(), props.className)}
    />
  );
}
GridListHeader.displayName = "GridListHeader";

/* -----------------------------------------------------------------------------
 * GridListItem
 * ---------------------------------------------------------------------------*/

export interface GridListItemProps<
  T extends object,
> extends RACGridListItemProps<T> {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode GridListItem} is a row of a {@linkcode GridList}, with a checkbox if a user can select it.
 */
export function GridListItem<T extends object>(props: GridListItemProps<T>) {
  return (
    <RACGridListItem
      {...props}
      className={composeRenderProps(
        props.className,
        (className, { isFocusVisible }) =>
          collectionListItemStyles({ className, isFocusVisible }),
      )}
    >
      {composeRenderProps(
        props.children,
        (children, { selectionBehavior, selectionMode }) => (
          <>
            {selectionBehavior === "toggle" && selectionMode !== "none" ? (
              <CheckboxField slot="selection">
                <CheckboxButton />
              </CheckboxField>
            ) : null}
            {children}
          </>
        ),
      )}
    </RACGridListItem>
  );
}
GridListItem.displayName = "GridListItem";

/* -----------------------------------------------------------------------------
 * GridListItemText
 * ---------------------------------------------------------------------------*/

export interface GridListItemTextProps extends ComponentProps<"span"> {
  /**
   * The text of the row.
   */
  children?: ReactNode;
  /**
   * The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element.
   */
  className?: string;
}

/**
 * {@linkcode GridListItemText} is a row's text, which fills the space beside any icon or button.
 */
export function GridListItemText(props: GridListItemTextProps) {
  return (
    <span
      {...props}
      className={twMerge(collectionListItemTextStyles(), props.className)}
    />
  );
}
GridListItemText.displayName = "GridListItemText";
