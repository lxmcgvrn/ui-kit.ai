import type { ForwardedRef, HTMLProps, ReactNode } from "react";

import { twMerge } from "tailwind-variants";

import type { Intent } from "../../types/intent";

import { renderSlot, Slot, type SlotNode } from "../../types/slotted-node";
import { tagVariants } from "./tag-variants";

export interface TagProps extends HTMLProps<HTMLDivElement>, TagCommonProps {
  /**
   * The tag's content, usually text.
   */
  children?: ReactNode;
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
 * {@linkcode Tag} is a short piece of information, such as a status or a category, and is often one of a group.
 */
export function Tag({
  children,
  className,
  intent,
  isDashed,
  ref,
  slotLeft,
  slotRight,
  variant,
  ...props
}: TagProps) {
  return (
    <div
      {...props}
      className={twMerge(
        tagVariants({
          isDashed,
          variant,
        }),
        className,
        intent,
      )}
      ref={ref}
    >
      {renderSlot(slotLeft, {
        "data-slot": Slot.LEFT,
      })}
      {children}

      {renderSlot(slotRight, {
        "data-slot": Slot.RIGHT,
      })}
    </div>
  );
}
Tag.displayName = "Tag";

export interface TagCommonProps {
  /**
   * The [intent](https://ui-kit.ai/docs/getting-started/theme#intent-api) to express, which restyles the element in its semantic color.
   */
  intent?: Intent;
  /**
   * Whether the tag has a dashed border.
   */
  isDashed?: boolean;
  /**
   * A decorative element, such as an icon, before the content, with less padding on that side.
   */
  slotLeft?: SlotNode;
  /**
   * A decorative element, such as an icon, after the content, with less padding on that side.
   */
  slotRight?: SlotNode;

  /**
   * The tag's visual style.
   */
  variant?: TagVariant;
}

/**
 * A tag's visual style.
 */
export type TagVariant = "default" | "solid";
