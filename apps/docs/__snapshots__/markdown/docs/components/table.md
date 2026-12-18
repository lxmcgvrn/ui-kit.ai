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

### Pagination

```tsx
import { Button, Cell, Column, Label, Row, Select, SelectButton, Table, TableBody, TableHeader } from "@ui-kit.ai/components";
import { ChevronLeftIcon, ChevronRightIcon, ChevronsLeftIcon, ChevronsRightIcon } from "lucide-react";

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
        <ChevronsLeftIcon />
      </Button>
      <Button aria-label="Previous page" isIcon variant="tertiary">
        <ChevronLeftIcon />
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
        <ChevronRightIcon />
      </Button>
      <Button aria-label="Last page" isIcon variant="tertiary">
        <ChevronsRightIcon />
      </Button>
    </div>
    <Select
      className="flex w-auto items-center gap-2"
      defaultSelectedKey="10"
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

`aria-describedby`

```ts
string
```

Identifies the element (or elements) that describes the object.

`aria-details`

```ts
string
```

Identifies the element (or elements) that provide a detailed, extended description for the object.

`aria-label`

```ts
string
```

Defines a string value that labels the current element.

`aria-labelledby`

```ts
string
```

Identifies the element (or elements) that labels the current element.

`children`

```ts
React.ReactNode
```

The elements that make up the table. Includes the TableHeader, TableBody, Columns, and Rows.

`className`

```ts
| string
| ((
    values: TableRenderProps & {
      defaultClassName: string | undefined
    },
  ) => string)
```

The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state.

`defaultSelectedKeys`

```ts
Iterable<Key> | "all"
```

The initial selected keys in the collection (uncontrolled).

`disabledBehavior`

```ts
DisabledBehavior
```

Default: `"selection"`

Whether `disabledKeys` applies to all interactions, or only selection.

`disabledKeys`

```ts
Iterable<Key>
```

A list of row keys to disable.

`disallowEmptySelection`

```ts
boolean
```

Whether the collection allows empty selection.

`dragAndDropHooks`

```ts
DragAndDropHooks
```

The drag and drop hooks returned by `useDragAndDrop` used to enable drag and drop behavior for the Table.

`escapeKeyBehavior`

```ts
"clearSelection" | "none"
```

Default: `"clearSelection"`

Whether pressing the escape key should clear selection in the table or not.

Most experiences should not modify this option as it eliminates a keyboard user's ability to easily clear selection. Only use if the escape key is being handled externally or should not trigger selection clearing contextually.

`isCompact`

```ts
boolean
```

Whether to remove the padding before the first column and after the last, to line the table up with the content around it.

`onRowAction`

```ts
(key: Key) => void
```

Handler that is called when a user performs an action on the row.

`onScroll`

```ts
(
  e: React.UIEvent<HTMLTableElement, UIEvent>,
) => void
```

Handler that is called when a user scrolls. See [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Element/scroll_event).

`onSelectionChange`

```ts
(keys: Selection) => void
```

Handler that is called when the selection changes.

`onSortChange`

```ts
(descriptor: SortDescriptor) => any
```

Handler that is called when the sorted column or direction changes.

`selectedKeys`

```ts
Iterable<Key> | "all"
```

The currently selected keys in the collection (controlled).

`selectionBehavior`

```ts
SelectionBehavior
```

Default: `"toggle"`

How multiple selection should behave in the collection.

`selectionMode`

```ts
SelectionMode
```

The type of selection that is allowed in the collection.

`shouldSelectOnPressUp`

```ts
boolean
```

Whether selection should occur on press up instead of press down.

`slot`

```ts
string | null
```

A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent.

`sortDescriptor`

```ts
SortDescriptor
```

The current sorted column and direction.

`style`

```ts
| React.CSSProperties
| ((
    values: TableRenderProps & {
      defaultStyle: React.CSSProperties
    },
  ) => React.CSSProperties | undefined)
```

The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state.
