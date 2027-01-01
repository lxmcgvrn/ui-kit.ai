"use client";

import type { ForwardedRef } from "react";
import type {
  TagGroupProps as RACTagGroupProps,
  TagListProps as RACTagListProps,
  TagProps as RACTagProps,
} from "react-aria-components";

import { IconX } from "@tabler/icons-react";
import {
  composeRenderProps,
  Button as RACButton,
  Tag as RACTag,
  TagGroup as RACTagGroup,
  TagList as RACTagList,
} from "react-aria-components";
import { tv, twMerge } from "tailwind-variants";

import type { Intent } from "../../types/intent";
import type { Tag } from "../tag/tag";

import { mergeClassName } from "../../lib/merge-class-name";
import { pressableTagVariants } from "../tag/tag-variants";

/* -----------------------------------------------------------------------------
 * TagGroup
 * ---------------------------------------------------------------------------*/

export interface TagGroupProps extends RACTagGroupProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode TagGroup} is a list of {@linkcode Tag}s that a user can select, or remove one by one, with a label and help.
 *
 * @see https://react-aria.adobe.com/TagGroup
 */
export function TagGroup(props: TagGroupProps) {
  return (
    <RACTagGroup {...props} className={twMerge("w-full", props.className)} />
  );
}
TagGroup.displayName = "TagGroup";

/* -----------------------------------------------------------------------------
 * TagList
 * ---------------------------------------------------------------------------*/

export interface TagListProps<T extends object> extends RACTagListProps<T> {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode TagList} holds the tags of a {@linkcode TagGroup}, on as many lines as they need.
 */
export function TagList<T extends object>(props: TagListProps<T>) {
  return (
    <RACTagList
      {...props}
      className={mergeClassName(
        "flex flex-wrap gap-1.5 text-sm",
        props.className,
      )}
    />
  );
}
TagList.displayName = "TagList";

/* -----------------------------------------------------------------------------
 * TagListItem
 * ---------------------------------------------------------------------------*/

export interface TagListItemProps extends RACTagProps {
  /**
   * The [intent](https://ui-kit.ai/docs/getting-started/theme#intent-api) to express, which restyles the element in its semantic color.
   */
  intent?: Intent;
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode TagListItem} is one tag in a {@linkcode TagList}, with a button to remove it if the group has `onRemove`.
 */
export function TagListItem({ intent, ...props }: TagListItemProps) {
  return (
    <RACTag
      textValue={
        typeof props.children === "string" ? props.children : undefined
      }
      {...props}
      className={composeRenderProps(
        props.className,
        (className, { isSelected }) =>
          twMerge(
            tagListItemStyles({ variant: isSelected ? "solid" : "default" }),
            intent,
            className,
          ),
      )}
    >
      {composeRenderProps(props.children, (children, { allowsRemoving }) => (
        <>
          {children}
          {allowsRemoving ? (
            <RACButton className={removeButtonStyles()} slot="remove">
              <IconX aria-hidden />
            </RACButton>
          ) : null}
        </>
      ))}
    </RACTag>
  );
}
TagListItem.displayName = "TagListItem";

const tagListItemStyles = tv({
  base: "cursor-default disabled:cursor-not-allowed disabled:opacity-50",
  extend: pressableTagVariants,
  variants: {
    variant: {
      // for the button that removes it
      solid: "on-accent",
    },
  },
});

const removeButtonStyles = tv({
  base: [
    // spacing
    "-me-1.5",
    // shape
    "rounded-full",
    // color
    "text-placeholder",
    // behavior
    "cursor-pointer",
    // motion
    "transition-colors ease-out",
    // hover
    "hover:text-lo-contrast",
    // focus
    "focus-ring",
    // pressed
    "pressed:text-hi-contrast",
  ],
});
