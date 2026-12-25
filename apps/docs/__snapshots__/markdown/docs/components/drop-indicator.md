# DropIndicator

`DropIndicator` is the line that shows where a dragged row of a [`GridList`](https://ui-kit.ai/docs/components/grid-list) or [`Table`](https://ui-kit.ai/docs/components/table) will land.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/drop-indicator)
-   [React Aria](https://react-aria.adobe.com/dnd)

```tsx
import { DropIndicator, GridList, GridListItem, GridListItemText } from "@ui-kit.ai/components";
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
  );
}
```

## Examples

### Table

```tsx
import { Cell, Column, DropIndicator, Row, Table, TableBody, TableHeader } from "@ui-kit.ai/components";
import { useDragAndDrop, useListData } from "react-aria-components";

export default function DropIndicatorTable() {
  const list = useListData({
    initialItems: [
      { days: 3, id: "Design" },
      { days: 5, id: "Build" },
      { days: 2, id: "Test" },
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
    <Table aria-label="Steps" dragAndDropHooks={dragAndDropHooks}>
      <TableHeader>
        <Column isRowHeader>Step</Column>
        <Column alignment="end">Days</Column>
      </TableHeader>
      <TableBody items={list.items}>
        {({ days, id }) => (
          <Row>
            <Cell>{id}</Cell>
            <Cell alignment="end">{days}</Cell>
          </Row>
        )}
      </TableBody>
    </Table>
  );
}
```

### Tree

```tsx
import type { TreeData as RACTreeData } from "react-aria-components";

import { DropIndicator, Tree, TreeItem, TreeItemContent, TreeItemText } from "@ui-kit.ai/components";
import { Collection as RACCollection, useDragAndDrop, useTreeData } from "react-aria-components";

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
    <Tree
      aria-label="Files"
      defaultExpandedKeys={["src", "docs"]}
      dragAndDropHooks={dragAndDropHooks}
      items={tree.items}
    >
      {renderItem}
    </Tree>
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
```

## Props

### DropIndicator

| Prop | Type | Description |
| --- | --- | --- |
| `target` (required) | `DropTarget` | The drop target that the drop indicator represents. |
| `children` | `ChildrenOrFunction<DropIndicatorRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<DropIndicatorRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `ref` | `React.ForwardedRef<HTMLElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", DropIndicatorRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `style` | `StyleOrFunction<DropIndicatorRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
