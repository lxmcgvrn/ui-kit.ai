import type { HTMLProps } from "react";

import { twMerge } from "tailwind-variants";

export interface SkeletonProps extends HTMLProps<HTMLDivElement> {
  /**
   * The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element.
   */
  className?: string;
}

/**
 * {@linkcode Skeleton} is an animated placeholder in the shape of content that's still loading, such as text.
 */
export function Skeleton(props: SkeletonProps) {
  return (
    <div
      {...props}
      className={twMerge(
        "h-4 max-w-full",
        "rounded-sm",
        "animate-pulse",

        "bg-tint-hi-contrast",
        props.className,
      )}
    />
  );
}
Skeleton.displayName = "Skeleton";
