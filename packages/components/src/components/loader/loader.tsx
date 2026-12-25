import type { SVGProps } from "react";

import { IconLoader2 } from "@tabler/icons-react";
import { twMerge } from "tailwind-variants";

export interface LoaderProps extends SVGProps<SVGSVGElement> {
  /**
   * The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element.
   */
  className?: string;
}

/**
 * {@linkcode Loader} is a spinning icon that shows something is still loading, at the size of the icons near it.
 */
export function Loader({ className, ...rest }: LoaderProps) {
  return (
    <IconLoader2 {...rest} className={twMerge("animate-spin", className)} />
  );
}
Loader.displayName = "Loader";
