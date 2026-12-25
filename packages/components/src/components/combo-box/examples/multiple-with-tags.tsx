"use client";

import {
  ComboBox,
  ComboBoxButton,
  ComboBoxFieldGroup,
  ComboBoxInput,
  ComboBoxValue,
  Label,
  TagGroup,
  TagList,
  TagListItem,
} from "@ui-kit.ai/components";

export default function ComboBoxMultipleWithTags() {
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
        <ComboBoxValue>
          {({ state }) => (
            <TagGroup
              aria-label="Selected labels"
              onRemove={(removed) => {
                state.setValue(
                  state.selectedItems
                    .map((item) => item.key)
                    .filter((key) => !removed.has(key)),
                );
              }}
            >
              <TagList items={state.selectedItems}>
                {(item) => (
                  <TagListItem id={item.key}>{item.textValue}</TagListItem>
                )}
              </TagList>
            </TagGroup>
          )}
        </ComboBoxValue>
      </ComboBox>
    </div>
  );
}
