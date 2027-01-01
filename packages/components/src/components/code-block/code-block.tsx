import type { ComponentProps } from "react";

import { tv } from "tailwind-variants";

import { Highlighted } from "#highlighted";

import type { Card } from "../card/card";

export interface CodeBlockProps extends Omit<
  ComponentProps<"pre">,
  "children"
> {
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
   * Whether to number each line. Copied code leaves the numbers out.
   */
  showLineNumbers?: boolean;
}

/**
 * {@linkcode CodeBlock} shows code, highlighted by Shiki. It has no frame of its own, so put it inside a
 * {@linkcode Card}.
 */
export function CodeBlock({
  children,
  className,
  language,
  showLineNumbers = false,
  ...props
}: CodeBlockProps) {
  const code = children.trimEnd();

  return (
    <pre
      {...props}
      className={codeBlockStyles({ className })}
      data-lines={showLineNumbers ? numberLines(code) : undefined}
      dir="ltr"
    >
      <code className={language != null ? `language-${language}` : undefined}>
        {language != null ? (
          <Highlighted language={language}>{code}</Highlighted>
        ) : (
          code
        )}
      </code>
    </pre>
  );
}
CodeBlock.displayName = "CodeBlock";

// The empty text stops screen readers from reading the numbers out.
const LINE_NUMBERS = "data-lines:before:content-[attr(data-lines)_/_'']";

const codeBlockStyles = tv({
  base: [
    "flex scrollbar-thin overflow-auto",
    "rounded-sm",
    "font-mono text-sm",
    "focus-ring",

    "text-hi-contrast",

    // line numbers
    "data-lines:before:me-4 data-lines:before:text-end",
    "data-lines:before:text-placeholder",
    LINE_NUMBERS,
  ],
});

function numberLines(code: string) {
  return code
    .split("\n")
    .map((_, index) => index + 1)
    .join("\n");
}
