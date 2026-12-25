import { IconChevronRight } from "@tabler/icons-react";
import { Button as RACButton } from "react-aria-components";

import { collectionItemButtonStyles } from "../styles/collection";

/**
 * The button that folds a row of a tree, which turns its chevron as it opens.
 */
export function TreeChevron() {
  return (
    <RACButton className={collectionItemButtonStyles()} slot="chevron">
      <IconChevronRight
        aria-hidden
        className="group-expanded/tree-item:rotate-90 transition-transform ease-out"
      />
    </RACButton>
  );
}
TreeChevron.displayName = "TreeChevron";
