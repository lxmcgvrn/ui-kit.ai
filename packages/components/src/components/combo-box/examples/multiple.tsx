import {
  ComboBox,
  ComboBoxButton,
  ComboBoxFieldGroup,
  ComboBoxInput,
  ComboBoxValue,
  Label,
} from "@ui-kit.ai/components";

export default function ComboBoxMultiple() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <ComboBox
        defaultValue={["bug", "docs"]}
        items={[
          { id: "bug", textValue: "Bug" },
          { id: "docs", textValue: "Docs" },
          { id: "design", textValue: "Design" },
          { id: "tests", textValue: "Tests" },
        ]}
        selectionMode="multiple"
      >
        <Label>Labels</Label>
        <ComboBoxFieldGroup>
          <ComboBoxInput placeholder="Type to search..." />
          <ComboBoxButton />
        </ComboBoxFieldGroup>
        <ComboBoxValue placeholder="No labels" />
      </ComboBox>
    </div>
  );
}
