import type { ComponentProps, ReactNode } from "react";

import { tv } from "tailwind-variants";

import type { ListBox } from "../list-box/list-box";
import type { Menu } from "../menu/menu";

export interface ItemIconProps extends ComponentProps<"div"> {
  /**
   * The icon.
   */
  children?: ReactNode;
  /**
   * The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element.
   */
  className?: string;
}

/**
 * {@linkcode ItemIcon} shows a row's icon in a square, beside its text and description, in a list such as a {@linkcode ListBox} or {@linkcode Menu}. It changes color along with the row when keyboard focus moves onto it.
 */
export function ItemIcon({ className, ...props }: ItemIconProps) {
  return <div {...props} className={itemIconStyles({ className })} />;
}
ItemIcon.displayName = "ItemIcon";

const itemIconStyles = tv({
  base: [
    "size-8",
    "flex shrink-0 items-center justify-center",
    "rounded-sm",
    "text-base text-lo-contrast",
    "bg-tint-hi-contrast",

    "group-focus-visible/item:text-on-accent",
    "group-focus-visible/item:bg-accent-hi-contrast",
  ],
});
