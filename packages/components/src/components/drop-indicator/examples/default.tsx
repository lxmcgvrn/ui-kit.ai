"use client";

import {
  DropIndicator,
  GridList,
  GridListItem,
  GridListItemText,
} from "@ui-kit.ai/components";
import { useDragAndDrop, useListData } from "react-aria-components";

export default function DropIndicatorDefault() {
  const list = useListData({
    initialItems: [
      { id: "Design" },
      { id: "Build" },
      { id: "Test" },
      { id: "Ship" },
    ],
  });

  const { dragAndDropHooks } = useDragAndDrop({
    getItems: (keys) => [...keys].map((key) => ({ "text/plain": String(key) })),
    onReorder: ({ keys, target }) => {
      if (target.dropPosition === "before") {
        list.moveBefore(target.key, keys);
      } else {
        list.moveAfter(target.key, keys);
      }
    },
    renderDropIndicator: (target) => <DropIndicator target={target} />,
  });

  return (
    <div className="w-3xs" data-example-layout>
      <GridList
        aria-label="Steps"
        dragAndDropHooks={dragAndDropHooks}
        items={list.items}
      >
        {({ id }) => (
          <GridListItem textValue={id}>
            <GridListItemText>{id}</GridListItemText>
          </GridListItem>
        )}
      </GridList>
    </div>
  );
}
