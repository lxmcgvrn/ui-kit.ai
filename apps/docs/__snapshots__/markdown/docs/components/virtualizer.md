# Virtualizer

`Virtualizer` keeps a long [`GridList`](https://ui-kit.ai/docs/components/grid-list), [`Table`](https://ui-kit.ai/docs/components/table) or [`Tree`](https://ui-kit.ai/docs/components/tree) fast, by rendering only the rows in view.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/virtualizer)
-   [React Aria](https://react-aria.adobe.com/Virtualizer)

```tsx
import { GridList, GridListItem, GridListItemText, ListLayout, Virtualizer } from "@ui-kit.ai/components";

const issues = Array.from({ length: 5000 }, (_, index) => ({
  id: index + 1,
  title: `Issue ${index + 1}`,
}));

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
```

## Usage guidelines

Give the list a height and let it scroll. The layout places its rows, so tell it how tall they are.

## Examples

### Grid

```tsx
import { IconFile } from "@tabler/icons-react";
import { GridLayout, GridList, GridListItem, GridListItemText, Virtualizer } from "@ui-kit.ai/components";
import { Size as RACSize } from "react-aria-components";

const files = Array.from({ length: 5000 }, (_, index) => ({
  id: index + 1,
  name: `Page ${index + 1}`,
}));

const size = new RACSize(80, 72);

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
      <GridListItem className="h-full flex-col justify-center" textValue={name}>
        <IconFile />
        <GridListItemText className="flex-none">{name}</GridListItemText>
      </GridListItem>
    )}
  </GridList>
</Virtualizer>
```

### Table

The header stays in view as the rows scroll, so give it a background to hide the ones under it.

```tsx
import { Cell, Column, Row, Table, TableBody, TableHeader, TableLayout, Virtualizer } from "@ui-kit.ai/components";

const issues = Array.from({ length: 5000 }, (_, index) => ({
  id: index + 1,
  status: index % 3 === 0 ? "Open" : "Closed",
  title: `Issue ${index + 1}`,
}));

<Virtualizer
  layout={TableLayout}
  layoutOptions={{ headingHeight: 40, rowHeight: 40 }}
>
  <Table aria-label="Issues" className="h-52 overflow-auto">
    <TableHeader className="bg-base-raised h-full">
      <Column isRowHeader>Title</Column>
      <Column>Status</Column>
    </TableHeader>
    <TableBody items={issues}>
      {({ status, title }) => (
        <Row>
          <Cell>{title}</Cell>
          <Cell>{status}</Cell>
        </Row>
      )}
    </TableBody>
  </Table>
</Virtualizer>
```

## Props

### Virtualizer

| Prop | Type | Description |
| --- | --- | --- |
| `children` (required) | `React.ReactNode` | The child collection to virtualize (e.g. ListBox, GridList, or Table). |
| `layout` (required) | `LayoutClass<O> \| ILayout<O>` | The layout object that determines the position and size of the visible elements. |
| `layoutOptions` | `O` | Options for the layout. |
| `shouldObserveItemSize` | `boolean` | Whether to observe each item's size with a ResizeObserver and re-measure when it changes. |
