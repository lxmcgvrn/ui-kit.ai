import type { HTMLProps, ReactNode } from "react";

import { tv, twMerge } from "tailwind-variants";

export interface KbdProps extends HTMLProps<HTMLDivElement> {
  /**
   * The keys to show, such as `⌘K`.
   */
  children?: ReactNode;
  /**
   * The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element.
   */
  className?: string;
}

/**
 * {@linkcode Kbd} shows a keyboard shortcut as a row of keys, such as the one that opens a search dialog.
 */
export function Kbd(props: KbdProps) {
  return (
    <div {...props} className={twMerge(kbdStyles(), props.className)}>
      <span className="block">{props.children}</span>
    </div>
  );
}
Kbd.displayName = "Kbd";

const kbdStyles = tv({
  base: [
    "align-text-bottom",
    "px-1",
    "w-min min-w-5",
    "text-center text-xs font-medium whitespace-nowrap",
    "text-lo-contrast",
    "bg-tint-hi-contrast",
    "rounded-sm border border-b-2 border-lo-contrast",
  ],
});
