# Table

`Table` shows data in rows and columns, which a user can select and navigate with arrow keys.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/table)
-   [React Aria](https://react-aria.adobe.com/Table)

```tsx
import { Cell, Column, Row, Table, TableBody, TableHeader } from "@ui-kit.ai/components";

<Table aria-label="Table">
  <TableHeader>
    <Column isRowHeader>Code</Column>
    <Column>Name</Column>
    <Column alignment="end">High</Column>
    <Column alignment="end">Open</Column>
    <Column alignment="end">Close</Column>
  </TableHeader>
  <TableBody>
    <Row>
      <Cell>TSLA</Cell>
      <Cell>Tesla Inc.</Cell>
      <Cell alignment="end">720.00</Cell>
      <Cell alignment="end">710.00</Cell>
      <Cell alignment="end">735.00</Cell>
    </Row>
    <Row>
      <Cell>AMZN</Cell>
      <Cell>Amazon.com Inc.</Cell>
      <Cell alignment="end">3450.00</Cell>
      <Cell alignment="end">3420.00</Cell>
      <Cell alignment="end">3475.00</Cell>
    </Row>
    <Row>
      <Cell>GOOGL</Cell>
      <Cell>Alphabet Inc.</Cell>
      <Cell alignment="end">2800.50</Cell>
      <Cell alignment="end">2780.00</Cell>
      <Cell alignment="end">2825.00</Cell>
    </Row>
  </TableBody>
</Table>
```

## Examples

### Compact

```tsx
import { Cell, Column, Heading, Row, Table, TableBody, TableHeader } from "@ui-kit.ai/components";

<div className="w-full">
  <Heading level={3}>Stocks</Heading>
  <Table aria-label="Stocks" isCompact>
    <TableHeader>
      <Column isRowHeader>Code</Column>
      <Column>Name</Column>
      <Column alignment="end">High</Column>
    </TableHeader>
    <TableBody>
      <Row>
        <Cell>TSLA</Cell>
        <Cell>Tesla Inc.</Cell>
        <Cell alignment="end">720.00</Cell>
      </Row>
      <Row>
        <Cell>AMZN</Cell>
        <Cell>Amazon.com Inc.</Cell>
        <Cell alignment="end">3450.00</Cell>
      </Row>
    </TableBody>
  </Table>
</div>
```

### Pagination

```tsx
import { IconChevronLeft, IconChevronRight, IconChevronsLeft, IconChevronsRight } from "@tabler/icons-react";
import { Button, Cell, Column, Label, Row, Select, SelectButton, Table, TableBody, TableHeader } from "@ui-kit.ai/components";

<div>
  <Table aria-label="Table">
    <TableHeader>
      <Column isRowHeader>Code</Column>
      <Column>Name</Column>
      <Column alignment="end">High</Column>
      <Column alignment="end">Open</Column>
      <Column alignment="end">Close</Column>
    </TableHeader>
    <TableBody>
      <Row>
        <Cell>TSLA</Cell>
        <Cell>Tesla Inc.</Cell>
        <Cell alignment="end">720.00</Cell>
        <Cell alignment="end">710.00</Cell>
        <Cell alignment="end">735.00</Cell>
      </Row>
      <Row>
        <Cell>AMZN</Cell>
        <Cell>Amazon.com Inc.</Cell>
        <Cell alignment="end">3450.00</Cell>
        <Cell alignment="end">3420.00</Cell>
        <Cell alignment="end">3475.00</Cell>
      </Row>
      <Row>
        <Cell>GOOGL</Cell>
        <Cell>Alphabet Inc.</Cell>
        <Cell alignment="end">2800.50</Cell>
        <Cell alignment="end">2780.00</Cell>
        <Cell alignment="end">2825.00</Cell>
      </Row>
    </TableBody>
  </Table>
  <div className="mt-4 flex w-full items-center justify-between">
    <span className="text-lo-contrast block shrink-0 text-sm font-medium whitespace-nowrap">
      1-10 of 100
    </span>
    <div className="flex items-center justify-center gap-1">
      <Button aria-label="First page" isIcon variant="tertiary">
        <IconChevronsLeft />
      </Button>
      <Button aria-label="Previous page" isIcon variant="tertiary">
        <IconChevronLeft />
      </Button>
      <Button aria-label="Page 2" isIcon variant="tertiary">
        2
      </Button>
      <Button aria-label="Page 3" data-current isIcon variant="primary">
        3
      </Button>
      <Button aria-label="Page 4" isIcon variant="tertiary">
        4
      </Button>
      <Button aria-label="Next page" isIcon variant="tertiary">
        <IconChevronRight />
      </Button>
      <Button aria-label="Last page" isIcon variant="tertiary">
        <IconChevronsRight />
      </Button>
    </div>
    <Select
      className="flex w-auto items-center gap-2"
      defaultValue="10"
      items={[
        { id: "10", textValue: "10" },
        { id: "20", textValue: "20" },
        { id: "50", textValue: "50" },
      ]}
    >
      <Label className="mb-0">Rows</Label>
      <SelectButton className="w-auto" isBorderless />
    </Select>
  </div>
</div>
```

### With card

```tsx
import { Card, Cell, Column, Row, Table, TableBody, TableHeader } from "@ui-kit.ai/components";

<Card>
  <Table aria-label="Table">
    <TableHeader>
      <Column isRowHeader>Code</Column>
      <Column>Name</Column>
      <Column alignment="end">High</Column>
      <Column alignment="end">Open</Column>
      <Column alignment="end">Close</Column>
    </TableHeader>
    <TableBody>
      <Row>
        <Cell>TSLA</Cell>
        <Cell>Tesla Inc.</Cell>
        <Cell alignment="end">720.00</Cell>
        <Cell alignment="end">710.00</Cell>
        <Cell alignment="end">735.00</Cell>
      </Row>
      <Row>
        <Cell>AMZN</Cell>
        <Cell>Amazon.com Inc.</Cell>
        <Cell alignment="end">3450.00</Cell>
        <Cell alignment="end">3420.00</Cell>
        <Cell alignment="end">3475.00</Cell>
      </Row>
      <Row>
        <Cell>GOOGL</Cell>
        <Cell>Alphabet Inc.</Cell>
        <Cell alignment="end">2800.50</Cell>
        <Cell alignment="end">2780.00</Cell>
        <Cell alignment="end">2825.00</Cell>
      </Row>
    </TableBody>
  </Table>
</Card>
```

## Props

| Prop | Type | Description |
| --- | --- | --- |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `children` | `React.ReactNode` | The elements that make up the table. Includes the TableHeader, TableBody, Columns, and Rows. |
| `className` | `ClassNameOrFunction<TableRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `defaultExpandedKeys` | `Iterable<Key>` | The initial expanded keys in the collection (uncontrolled). |
| `defaultSelectedKeys` | `"all" \| Iterable<Key>` | The initial selected keys in the collection (uncontrolled). |
| `disabledBehavior` | `DisabledBehavior` | Whether `disabledKeys` applies to all interactions, or only selection. Default: `"all"` |
| `disabledKeys` | `Iterable<Key>` | A list of row keys to disable. |
| `disallowEmptySelection` | `boolean` | Whether the collection allows empty selection. |
| `dragAndDropHooks` | `DragAndDropHooks` | The drag and drop hooks returned by `useDragAndDrop` used to enable drag and drop behavior for the Table. |
| `escapeKeyBehavior` | `"clearSelection" \| "none"` | Whether pressing the escape key should clear selection in the table or not. Most experiences should not modify this option as it eliminates a keyboard user's ability to easily clear selection. Only use if the escape key is being handled externally or should not trigger selection clearing contextually. Default: `"clearSelection"` |
| `expandedKeys` | `Iterable<Key>` | The currently expanded keys in the collection (controlled). |
| `isCompact` | `boolean` | Whether to remove the padding before the first column and after the last, to line the table up with the content around it. |
| `keyboardNavigationBehavior` | `"arrow" \| "tab"` | Whether keyboard navigation to focusable elements within the cells is via the left/right arrow keys or the tab key. Default: `"arrow"` |
| `onExpandedChange` | `(keys: Set<Key>) => any` | Handler that is called when items are expanded or collapsed. |
| `onRowAction` | `(key: Key) => void` | Handler that is called when a user performs an action on the row. |
| `onSelectionChange` | `(keys: Selection) => void` | Handler that is called when the selection changes. |
| `onSortChange` | `(descriptor: SortDescriptor) => any` | Handler that is called when the sorted column or direction changes. |
| `render` | `DOMRenderFunction<"div" \| "table", TableRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `selectedKeys` | `"all" \| Iterable<Key>` | The currently selected keys in the collection (controlled). |
| `selectionBehavior` | `SelectionBehavior` | How multiple selection should behave in the collection. Default: `"toggle"` |
| `selectionMode` | `SelectionMode` | The type of selection that is allowed in the collection. |
| `shouldSelectOnPressUp` | `boolean` | Whether selection should occur on press up instead of press down. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `sortDescriptor` | `SortDescriptor` | The current sorted column and direction. |
| `style` | `StyleOrFunction<TableRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `treeColumn` | `Key` | The id of the column that displays hierarchical data. |

Also takes the standard props of its element.
