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
    <CheckboxField slot="selection">
      {/* `leading-none` keeps the page still when the arrow keys reach the checkbox: https://github.com/adobe/react-spectrum/issues/10196 */}
      <CheckboxButton className="leading-none" />
    </CheckboxField>
  );
}
SelectionCheckbox.displayName = "SelectionCheckbox";
