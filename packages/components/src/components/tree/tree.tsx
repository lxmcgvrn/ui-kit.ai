"use client";

import type { ComponentProps, ForwardedRef, ReactNode } from "react";
import type {
  GridListHeaderProps as RACGridListHeaderProps,
  GridListSectionProps as RACGridListSectionProps,
  TreeItemProps as RACTreeItemProps,
  TreeProps as RACTreeProps,
} from "react-aria-components";

import {
  Tree as RACTree,
  TreeHeader as RACTreeHeader,
  TreeItem as RACTreeItem,
  TreeItemContent as RACTreeItemContent,
  TreeSection as RACTreeSection,
} from "react-aria-components";
import { twMerge } from "tailwind-variants";

import { mergeClassName } from "../../lib/merge-class-name";
import { SelectionCheckbox } from "../../lib/selection-checkbox";
import { TreeChevron } from "../../lib/tree-chevron";
import {
  collectionHeaderStyles,
  collectionItemTextStyles,
  collectionSectionStyles,
  collectionStyles,
  collectionTreeItemStyles,
} from "../../styles/collection";

/* -----------------------------------------------------------------------------
 * Tree
 * ---------------------------------------------------------------------------*/

export interface TreeProps<T extends object> extends RACTreeProps<T> {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode Tree} is a list of rows that can nest inside one another, such as the files and folders of a project.
 *
 * @see https://react-aria.adobe.com/Tree
 */
export function Tree<T extends object>(props: TreeProps<T>) {
  return (
    <RACTree
      {...props}
      className={mergeClassName(
        [collectionStyles(), "w-full"],
        props.className,
      )}
    />
  );
}
Tree.displayName = "Tree";

/* -----------------------------------------------------------------------------
 * TreeSection
 * ---------------------------------------------------------------------------*/

export interface TreeSectionProps<
  T extends object,
> extends RACGridListSectionProps<T> {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode TreeSection} is a group of rows that never folds, labeled by its {@linkcode TreeHeader}.
 */
export function TreeSection<T extends object>(props: TreeSectionProps<T>) {
  return (
    <RACTreeSection
      {...props}
      className={twMerge(collectionSectionStyles(), props.className)}
    />
  );
}
TreeSection.displayName = "TreeSection";

/* -----------------------------------------------------------------------------
 * TreeHeader
 * ---------------------------------------------------------------------------*/

export interface TreeHeaderProps extends RACGridListHeaderProps {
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
 * {@linkcode TreeHeader} is the heading of a {@linkcode TreeSection}.
 */
export function TreeHeader(props: TreeHeaderProps) {
  return (
    <RACTreeHeader
      {...props}
      className={twMerge(collectionHeaderStyles(), props.className)}
    />
  );
}
TreeHeader.displayName = "TreeHeader";

/* -----------------------------------------------------------------------------
 * TreeItem
 * ---------------------------------------------------------------------------*/

export interface TreeItemProps<T extends object> extends RACTreeItemProps<T> {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode TreeItem} is a row of a {@linkcode Tree}, which holds its content and the rows nested in it.
 */
export function TreeItem<T extends object>(props: TreeItemProps<T>) {
  return (
    <RACTreeItem
      {...props}
      className={mergeClassName(collectionTreeItemStyles(), props.className)}
    />
  );
}
TreeItem.displayName = "TreeItem";

/* -----------------------------------------------------------------------------
 * TreeItemContent
 * ---------------------------------------------------------------------------*/

export interface TreeItemContentProps {
  /**
   * The row's {@linkcode TreeItemText}, and any icon or button beside it.
   */
  children: ReactNode;
}

/**
 * {@linkcode TreeItemContent} is what a {@linkcode TreeItem} shows in its row, after a chevron if it folds.
 */
export function TreeItemContent({ children }: TreeItemContentProps) {
  return (
    <RACTreeItemContent>
      {({ hasChildItems, isExpanded, selectionBehavior, selectionMode }) => (
        <>
          {hasChildItems ? (
            <TreeChevron isExpanded={isExpanded} />
          ) : (
            <span className="w-3.5" />
          )}
          <SelectionCheckbox
            selectionBehavior={selectionBehavior}
            selectionMode={selectionMode}
          />
          {children}
        </>
      )}
    </RACTreeItemContent>
  );
}
TreeItemContent.displayName = "TreeItemContent";

/* -----------------------------------------------------------------------------
 * TreeItemText
 * ---------------------------------------------------------------------------*/

export interface TreeItemTextProps extends ComponentProps<"span"> {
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
 * {@linkcode TreeItemText} is a row's text, which fills the space beside any icon or button.
 */
export function TreeItemText(props: TreeItemTextProps) {
  return (
    <span
      {...props}
      className={twMerge(collectionItemTextStyles(), props.className)}
    />
  );
}
TreeItemText.displayName = "TreeItemText";
