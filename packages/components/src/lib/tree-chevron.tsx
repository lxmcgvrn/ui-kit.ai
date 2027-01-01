import { IconChevronDown, IconChevronRight } from "@tabler/icons-react";
import { Button as RACButton } from "react-aria-components";

import { AnimatedIcon } from "../components/animated-icon/animated-icon";

/**
 * The button that expands and collapses a row of a tree.
 */
export function TreeChevron({ isExpanded }: { isExpanded: boolean }) {
  return (
    <RACButton
      className="svg-lh text-placeholder focus-ring grid rounded-sm"
      slot="chevron"
    >
      <AnimatedIcon>
        {isExpanded ? (
          <IconChevronDown aria-hidden />
        ) : (
          <IconChevronRight aria-hidden />
        )}
      </AnimatedIcon>
    </RACButton>
  );
}
TreeChevron.displayName = "TreeChevron";
