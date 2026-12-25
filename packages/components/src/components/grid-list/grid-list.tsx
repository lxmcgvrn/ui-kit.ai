"use client";

import type { ComponentProps, ForwardedRef } from "react";
import type {
  GridListItemProps as RACGridListItemProps,
  GridListLoadMoreItemProps as RACGridListLoadMoreItemProps,
  GridListProps as RACGridListProps,
  GridListSectionProps as RACGridListSectionProps,
} from "react-aria-components";

import {
  composeRenderProps,
  GridList as RACGridList,
  GridListHeader as RACGridListHeader,
  GridListItem as RACGridListItem,
  GridListLoadMoreItem as RACGridListLoadMoreItem,
  GridListSection as RACGridListSection,
} from "react-aria-components";
import { twMerge } from "tailwind-variants";

import type { ListBox } from "../list-box/list-box";

import { DragHandle } from "../../lib/drag-handle";
import { mergeClassName } from "../../lib/merge-class-name";
import { SelectionCheckbox } from "../../lib/selection-checkbox";
import {
  collectionHeaderStyles,
  collectionItemStyles,
  collectionItemTextStyles,
  collectionLoadMoreContentStyles,
  collectionLoadMoreStyles,
  collectionSectionStyles,
  collectionStyles,
} from "../../styles/collection";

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
      className={mergeClassName(
        [collectionStyles(), "w-full"],
        props.className,
      )}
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
> {}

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
      className={mergeClassName(
        [collectionItemStyles(), "flex"],
        props.className,
      )}
    >
      {composeRenderProps(
        props.children,
        (children, { allowsDragging, selectionBehavior, selectionMode }) => (
          <>
            {allowsDragging === true ? <DragHandle /> : null}
            <SelectionCheckbox
              selectionBehavior={selectionBehavior}
              selectionMode={selectionMode}
            />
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

export interface GridListItemTextProps extends ComponentProps<"span"> {}

/**
 * {@linkcode GridListItemText} is a row's text, which fills the space beside any icon or button.
 */
export function GridListItemText(props: GridListItemTextProps) {
  return (
    <span
      {...props}
      className={twMerge(collectionItemTextStyles(), "flex-1", props.className)}
    />
  );
}
GridListItemText.displayName = "GridListItemText";

/* -----------------------------------------------------------------------------
 * GridListLoadMoreItem
 * ---------------------------------------------------------------------------*/

export interface GridListLoadMoreItemProps extends RACGridListLoadMoreItemProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode GridListLoadMoreItem} loads more rows as a user scrolls near the end of a {@linkcode GridList}, and shows its children until they arrive.
 */
export function GridListLoadMoreItem(props: GridListLoadMoreItemProps) {
  return (
    <RACGridListLoadMoreItem
      {...props}
      className={twMerge(collectionLoadMoreStyles(), props.className)}
    >
      <div className={collectionLoadMoreContentStyles()}>{props.children}</div>
    </RACGridListLoadMoreItem>
  );
}
GridListLoadMoreItem.displayName = "GridListLoadMoreItem";
