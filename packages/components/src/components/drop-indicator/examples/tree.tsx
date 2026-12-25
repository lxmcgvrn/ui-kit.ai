"use client";

import type { TreeData as RACTreeData } from "react-aria-components";

import {
  DropIndicator,
  Tree,
  TreeItem,
  TreeItemContent,
  TreeItemText,
} from "@ui-kit.ai/components";
import {
  Collection as RACCollection,
  useDragAndDrop,
  useTreeData,
} from "react-aria-components";

interface File {
  children?: File[];
  id: string;
}

export default function DropIndicatorTree() {
  const tree = useTreeData<File>({
    initialItems: [
      { children: [{ id: "button.tsx" }, { id: "index.ts" }], id: "src" },
      { children: [{ id: "button.mdx" }], id: "docs" },
    ],
  });

  const { dragAndDropHooks } = useDragAndDrop({
    getItems: (keys) => [...keys].map((key) => ({ "text/plain": String(key) })),
    onMove: ({ keys, target }) => {
      if (target.dropPosition === "before") {
        tree.moveBefore(target.key, keys);
      } else if (target.dropPosition === "after") {
        tree.moveAfter(target.key, keys);
      } else {
        for (const key of keys) {
          tree.move(key, target.key, 0);
        }
      }
    },
    renderDropIndicator: (target) => <DropIndicator target={target} />,
  });

  return (
    <div className="w-3xs" data-example-layout>
      <Tree
        aria-label="Files"
        defaultExpandedKeys={["src", "docs"]}
        dragAndDropHooks={dragAndDropHooks}
        items={tree.items}
      >
        {renderItem}
      </Tree>
    </div>
  );
}

function renderItem({
  children,
  key,
  value,
}: RACTreeData<File>["items"][number]) {
  return (
    <TreeItem id={key} textValue={value.id}>
      <TreeItemContent>
        <TreeItemText>{value.id}</TreeItemText>
      </TreeItemContent>
      <RACCollection items={children ?? []}>{renderItem}</RACCollection>
    </TreeItem>
  );
}
