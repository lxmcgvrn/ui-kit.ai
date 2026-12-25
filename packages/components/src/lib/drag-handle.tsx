import { IconGripVertical } from "@tabler/icons-react";
import { Button as RACButton } from "react-aria-components";

import { collectionItemButtonStyles } from "../styles/collection";

/**
 * The button that drags a row, which also lets a user move the row with a keyboard.
 */
export function DragHandle() {
  return (
    <RACButton className={collectionItemButtonStyles()} slot="drag">
      <IconGripVertical aria-hidden />
    </RACButton>
  );
}
DragHandle.displayName = "DragHandle";
