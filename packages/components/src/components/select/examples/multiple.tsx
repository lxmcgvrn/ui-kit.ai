import { Label, Select, SelectButton } from "@ui-kit.ai/components";

export default function SelectMultiple() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <Select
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
        <SelectButton />
      </Select>
    </div>
  );
}
