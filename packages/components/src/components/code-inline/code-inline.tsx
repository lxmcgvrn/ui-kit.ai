import type { ForwardedRef } from "react";

import { tv, twMerge } from "tailwind-variants";

import { Highlighted } from "#highlighted";

export interface CodeInlineProps {
  /**
   * The code to show.
   */
  children: string;
  /**
   * The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element.
   */
  className?: string;
  /**
   * The language to highlight, such as `tsx`. The code is plain without one.
   */
  language?: string;
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLElement>;
}

/**
 * {@linkcode CodeInline} shows a short piece of code within a line of text, with syntax highlighting by Shiki.
 */
export function CodeInline({
  children,
  className,
  language,
  ref,
}: CodeInlineProps) {
  return (
    <code
      className={twMerge(
        codeInlineStyles({
          className: language != null ? `language-${language}` : undefined,
        }),
        className,
      )}
      dir="ltr"
      ref={ref}
    >
      {language != null ? (
        <Highlighted language={language}>{children}</Highlighted>
      ) : (
        children
      )}
    </code>
  );
}
CodeInline.displayName = "CodeInline";

const codeInlineStyles = tv({
  base: [
    "px-1 py-0.25",
    "rounded-sm",
    "text-[92%]",

    "bg-tint-lo-contrast text-hi-contrast",
  ],
});
