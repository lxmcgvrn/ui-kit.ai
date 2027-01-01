"use client";

import type { ComponentProps } from "react";

import { Link as RACLink } from "react-aria-components";
import { tv } from "tailwind-variants";

import { mergeClassName } from "../../lib/merge-class-name";

export interface LinkProps extends ComponentProps<typeof RACLink> {}

/**
 * {@linkcode Link} takes a user to another page or resource, either within the application or on another site.
 *
 * @see https://react-aria.adobe.com/Link
 */
export function Link(props: LinkProps) {
  return (
    <RACLink
      {...props}
      className={mergeClassName(linkStyles(), props.className)}
    />
  );
}
Link.displayName = "Link";

const linkStyles = tv({
  base: [
    // shape
    "rounded-sm",
    // color
    "text-hi-contrast decoration-(--theme-default-text-lo-contrast)",
    // motion
    "transition-colors ease-out",
    // hover
    "hover:underline",
    // focus
    "focus-ring",
    // pressed
    "pressed:underline pressed:decoration-current",
    // disabled
    "disabled:text-placeholder disabled:cursor-not-allowed",
  ],
});
