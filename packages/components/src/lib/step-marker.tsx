import type { ProgressListItemRenderProps as RACProgressListItemRenderProps } from "react-aria-components";

import { IconCheck } from "@tabler/icons-react";

/**
 * A step's number, or a checkmark once it's done. React Aria tells screen readers about both.
 */
export function StepMarker({
  isCompleted,
  stepNumber,
}: Pick<RACProgressListItemRenderProps, "isCompleted" | "stepNumber">) {
  if (isCompleted) {
    return <IconCheck aria-hidden />;
  }

  return (
    <span aria-hidden className="w-[1em] text-center tabular-nums">
      {stepNumber}
    </span>
  );
}
StepMarker.displayName = "StepMarker";
