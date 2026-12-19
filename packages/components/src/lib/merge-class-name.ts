import type { ClassValue } from "tailwind-variants";

import { composeRenderProps } from "react-aria-components";
import { twMerge } from "tailwind-variants";

/**
 * Adds a component's own classes to the `className` it's given, which wins where they conflict. React Aria's
 * components also take a function, which returns classes for their state.
 */
export function mergeClassName<T>(
  classes: ClassValue,
  className: ((renderProps: T) => string) | string | undefined,
) {
  return composeRenderProps(className, (className) =>
    twMerge(classes, className),
  );
}
