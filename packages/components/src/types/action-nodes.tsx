import type { ReactNode } from "react";

import { twMerge } from "tailwind-variants";

/**
 * Up to two actions, such as buttons.
 */
export type ActionNodes = [ReactNode, ReactNode?];

/**
 * Renders up to two actions, side by side.
 */
export function renderActionNodes({
  actions,
  className,
}: {
  actions: ActionNodes | undefined;
  className?: string;
}) {
  if (!Array.isArray(actions)) {
    return null;
  }

  return (
    <div className={twMerge("flex shrink-0 gap-2", className)}>
      {actions[0]}
      {actions[1]}
    </div>
  );
}
