"use client";

import {
  GridList,
  GridListItem,
  GridListItemText,
  ListLayout,
  Virtualizer,
} from "@ui-kit.ai/components";

const issues = Array.from({ length: 5000 }, (_, index) => ({
  id: index + 1,
  title: `Issue ${index + 1}`,
}));

export default function VirtualizerDefault() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <Virtualizer layout={ListLayout} layoutOptions={{ gap: 1, rowSize: 28 }}>
        <GridList
          aria-label="Issues"
          className="h-52 overflow-auto"
          items={issues}
          selectionMode="multiple"
        >
          {({ title }) => (
            <GridListItem textValue={title}>
              <GridListItemText>{title}</GridListItemText>
            </GridListItem>
          )}
        </GridList>
      </Virtualizer>
    </div>
  );
}
