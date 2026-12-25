import type { GridListItemRenderProps as RACGridListItemRenderProps } from "react-aria-components";

import {
  CheckboxButton,
  CheckboxField,
} from "../components/checkbox-field/checkbox-field";

/**
 * The checkbox that selects a row, in a list where clicking a row toggles it.
 */
export function SelectionCheckbox({
  selectionBehavior,
  selectionMode,
}: Pick<RACGridListItemRenderProps, "selectionBehavior" | "selectionMode">) {
  if (selectionBehavior !== "toggle" || selectionMode === "none") {
    return null;
  }

  return (
    <CheckboxField className="px-1.5" slot="selection">
      <CheckboxButton />
    </CheckboxField>
  );
}
SelectionCheckbox.displayName = "SelectionCheckbox";
