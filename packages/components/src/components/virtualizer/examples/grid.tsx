"use client";

import { IconFile } from "@tabler/icons-react";
import {
  GridLayout,
  GridList,
  GridListItem,
  GridListItemText,
  Virtualizer,
} from "@ui-kit.ai/components";
import { Size as RACSize } from "react-aria-components";

const files = Array.from({ length: 5000 }, (_, index) => ({
  id: index + 1,
  name: `Page ${index + 1}`,
}));

const size = new RACSize(80, 72);

export default function VirtualizerGrid() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <Virtualizer
        layout={GridLayout}
        layoutOptions={{
          maxItemSize: size,
          minItemSize: size,
          minSpace: new RACSize(8, 8),
        }}
      >
        <GridList
          aria-label="Files"
          className="h-52 overflow-auto"
          items={files}
          layout="grid"
        >
          {({ name }) => (
            <GridListItem
              className="h-full flex-col justify-center"
              textValue={name}
            >
              <IconFile />
              <GridListItemText className="flex-none">{name}</GridListItemText>
            </GridListItem>
          )}
        </GridList>
      </Virtualizer>
    </div>
  );
}
