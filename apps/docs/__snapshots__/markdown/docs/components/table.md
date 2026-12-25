# Table

`Table` shows data in rows and columns, which a user can select and navigate with arrow keys.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/table)
-   [React Aria](https://react-aria.adobe.com/Table)

```tsx
import { Cell, Column, Row, Table, TableBody, TableHeader } from "@ui-kit.ai/components";

<Table aria-label="Stocks">
  <TableHeader>
    <Column isRowHeader>Code</Column>
    <Column>Name</Column>
    <Column alignment="end">High</Column>
    <Column alignment="end">Close</Column>
  </TableHeader>
  <TableBody>
    <Row>
      <Cell>TSLA</Cell>
      <Cell>Tesla</Cell>
      <Cell alignment="end">720.00</Cell>
      <Cell alignment="end">735.00</Cell>
    </Row>
    <Row>
      <Cell>AMZN</Cell>
      <Cell>Amazon</Cell>
      <Cell alignment="end">3450.00</Cell>
      <Cell alignment="end">3475.00</Cell>
    </Row>
    <Row>
      <Cell>GOOGL</Cell>
      <Cell>Alphabet</Cell>
      <Cell alignment="end">2800.50</Cell>
      <Cell alignment="end">2825.00</Cell>
    </Row>
  </TableBody>
</Table>
```

## Examples

### Compact

```tsx
import { Cell, Column, Heading, Row, Table, TableBody, TableHeader } from "@ui-kit.ai/components";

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
      <Cell>Tesla</Cell>
      <Cell alignment="end">720.00</Cell>
    </Row>
    <Row>
      <Cell>AMZN</Cell>
      <Cell>Amazon</Cell>
      <Cell alignment="end">3450.00</Cell>
    </Row>
  </TableBody>
</Table>
```

### Pagination

```tsx
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import { Button, Cell, Column, Label, Row, Select, SelectButton, Table, TableBody, TableHeader } from "@ui-kit.ai/components";

<Table aria-label="Stocks">
  <TableHeader>
    <Column isRowHeader>Code</Column>
    <Column>Name</Column>
    <Column alignment="end">Price</Column>
  </TableHeader>
  <TableBody>
    <Row>
      <Cell>TSLA</Cell>
      <Cell>Tesla</Cell>
      <Cell alignment="end">735.00</Cell>
    </Row>
    <Row>
      <Cell>AMZN</Cell>
      <Cell>Amazon</Cell>
      <Cell alignment="end">3475.00</Cell>
    </Row>
    <Row>
      <Cell>GOOGL</Cell>
      <Cell>Alphabet</Cell>
      <Cell alignment="end">2825.00</Cell>
    </Row>
  </TableBody>
</Table>
<div className="mt-4 flex w-full items-center justify-between">
  <span className="text-lo-contrast block shrink-0 text-sm font-medium whitespace-nowrap">
    7–9 of 100
  </span>
  <nav aria-label="Pages" className="flex items-center justify-center gap-1">
    <Button aria-label="Previous page" isIcon variant="tertiary">
      <IconChevronLeft />
    </Button>
    <Button aria-label="Page 2" isIcon variant="tertiary">
      2
    </Button>
    <Button aria-current="page" aria-label="Page 3" isIcon variant="primary">
      3
    </Button>
    <Button aria-label="Page 4" isIcon variant="tertiary">
      4
    </Button>
    <Button aria-label="Next page" isIcon variant="tertiary">
      <IconChevronRight />
    </Button>
  </nav>
  <Select
    className="flex w-auto items-center gap-2"
    defaultValue="3"
    items={[
      { id: "3", textValue: "3" },
      { id: "5", textValue: "5" },
      { id: "10", textValue: "10" },
    ]}
  >
    <Label className="mb-0">Rows</Label>
    <SelectButton className="w-auto" isBorderless />
  </Select>
</div>
```

### Sorting

`Table` shows which column it's sorted by, and calls `onSortChange` when a user presses a header. It doesn't sort the rows itself, so sort your data by the column and direction it gives you.

```tsx
import { Cell, Column, Row, Table, TableBody, TableHeader } from "@ui-kit.ai/components";
import { useState } from "react";
import { type SortDescriptor as RACSortDescriptor } from "react-aria-components";

const RELEASES = [
  { changes: "1", date: "2025-10-09", version: "0.0.15" },
  { changes: "4", date: "2025-06-15", version: "0.0.14" },
  { changes: "3", date: "2025-05-28", version: "0.0.13" },
  { changes: "1", date: "2025-05-22", version: "0.0.12" },
];

export default function TableSorting() {
  const [sortDescriptor, setSortDescriptor] = useState<RACSortDescriptor>({
    column: "version",
    direction: "descending",
  });

  const column = sortDescriptor.column as keyof (typeof RELEASES)[number];
  const order = sortDescriptor.direction === "ascending" ? 1 : -1;
  const releases = [...RELEASES].sort(
    (a, b) =>
      order * a[column].localeCompare(b[column], "en", { numeric: true }),
  );

  return (
    <Table
      aria-label="Releases"
      onSortChange={setSortDescriptor}
      sortDescriptor={sortDescriptor}
    >
      <TableHeader>
        <Column allowsSorting id="version" isRowHeader>
          Version
        </Column>
        <Column allowsSorting id="date">
          Date
        </Column>
        <Column alignment="end" allowsSorting id="changes">
          Changes
        </Column>
      </TableHeader>
      <TableBody items={releases}>
        {({ changes, date, version }) => (
          <Row id={version}>
            <Cell>{version}</Cell>
            <Cell>{date}</Cell>
            <Cell alignment="end">{changes}</Cell>
          </Row>
        )}
      </TableBody>
    </Table>
  );
}
```

### With card

```tsx
import { Card, Cell, Column, Row, Table, TableBody, TableHeader } from "@ui-kit.ai/components";

<Card>
  <Table aria-label="Stocks">
    <TableHeader>
      <Column isRowHeader>Code</Column>
      <Column>Name</Column>
      <Column alignment="end">High</Column>
      <Column alignment="end">Close</Column>
    </TableHeader>
    <TableBody>
      <Row>
        <Cell>TSLA</Cell>
        <Cell>Tesla</Cell>
        <Cell alignment="end">720.00</Cell>
        <Cell alignment="end">735.00</Cell>
      </Row>
      <Row>
        <Cell>AMZN</Cell>
        <Cell>Amazon</Cell>
        <Cell alignment="end">3450.00</Cell>
        <Cell alignment="end">3475.00</Cell>
      </Row>
      <Row>
        <Cell>GOOGL</Cell>
        <Cell>Alphabet</Cell>
        <Cell alignment="end">2800.50</Cell>
        <Cell alignment="end">2825.00</Cell>
      </Row>
    </TableBody>
  </Table>
</Card>
```

### Resizing

Put the table in a `ResizableTableContainer`, and set `allowsResizing` on any column to resize.

```tsx
import { Cell, Column, ResizableTableContainer, Row, Table, TableBody, TableHeader } from "@ui-kit.ai/components";

<ResizableTableContainer className="max-w-sm">
  <Table aria-label="Releases">
    <TableHeader>
      <Column allowsResizing isRowHeader minWidth={96}>
        Version
      </Column>
      <Column allowsResizing minWidth={96}>
        Date
      </Column>
      <Column minWidth={96}>Status</Column>
    </TableHeader>
    <TableBody>
      <Row>
        <Cell>0.0.16</Cell>
        <Cell>June 18, 2026</Cell>
        <Cell>Draft</Cell>
      </Row>
      <Row>
        <Cell>0.0.15</Cell>
        <Cell>May 2, 2026</Cell>
        <Cell>Published</Cell>
      </Row>
      <Row>
        <Cell>0.0.14</Cell>
        <Cell>April 9, 2026</Cell>
        <Cell>Published</Cell>
      </Row>
    </TableBody>
  </Table>
</ResizableTableContainer>
```

### Footer

```tsx
import { Cell, Column, Row, Table, TableBody, TableFooter, TableHeader } from "@ui-kit.ai/components";

<Table aria-label="Package size">
  <TableHeader>
    <Column isRowHeader>File</Column>
    <Column alignment="end">Size</Column>
  </TableHeader>
  <TableBody>
    <Row>
      <Cell>index.js</Cell>
      <Cell alignment="end">48 kB</Cell>
    </Row>
    <Row>
      <Cell>style.css</Cell>
      <Cell alignment="end">21 kB</Cell>
    </Row>
  </TableBody>
  <TableFooter>
    <Row>
      <Cell>Total</Cell>
      <Cell alignment="end">69 kB</Cell>
    </Row>
  </TableFooter>
</Table>
```

### Loading more

`onLoadMore` can run again before more rows arrive, so return early while they are still loading.

```tsx
import { Cell, Column, Loader, Row, Table, TableBody, TableHeader, TableLoadMoreItem } from "@ui-kit.ai/components";
import { useState, useTransition } from "react";
import { Collection as RACCollection } from "react-aria-components";

const loadNextPage = () =>
  new Promise((resolve) => {
    setTimeout(resolve, 1000);
  });

export default function TableLoadMore() {
  const [count, setCount] = useState(20);
  const [isLoading, startLoading] = useTransition();
  const issues = Array.from({ length: count }, (_, index) => ({
    id: index + 1,
    status: index % 3 === 0 ? "Open" : "Closed",
    title: `Issue ${index + 1}`,
  }));

  const onLoadMore = () => {
    if (isLoading) {
      return;
    }
    startLoading(async () => {
      await loadNextPage();
      setCount((count) => count + 20);
    });
  };

  return (
    <Table aria-label="Issues">
      <TableHeader>
        <Column isRowHeader>Title</Column>
        <Column>Status</Column>
      </TableHeader>
      <TableBody>
        <RACCollection items={issues}>
          {({ status, title }) => (
            <Row>
              <Cell>{title}</Cell>
              <Cell>{status}</Cell>
            </Row>
          )}
        </RACCollection>
        <TableLoadMoreItem isLoading={isLoading} onLoadMore={onLoadMore}>
          <Loader /> Loading more…
        </TableLoadMoreItem>
      </TableBody>
    </Table>
  );
}
```

## Props

### Table

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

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
| `ref` | `React.ForwardedRef<HTMLTableElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div" \| "table", TableRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `selectedKeys` | `"all" \| Iterable<Key>` | The currently selected keys in the collection (controlled). |
| `selectionBehavior` | `SelectionBehavior` | How multiple selection should behave in the collection. Default: `"toggle"` |
| `selectionMode` | `SelectionMode` | The type of selection that is allowed in the collection. |
| `shouldSelectOnPressUp` | `boolean` | Whether selection should occur on press up instead of press down. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `sortDescriptor` | `SortDescriptor` | The current sorted column and direction. |
| `style` | `StyleOrFunction<TableRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `treeColumn` | `Key` | The id of the column that displays hierarchical data. |

### Cell

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `alignment` | `"center" \| "end" \| "start"` | How the content is aligned horizontally. |
| `allowsArrowNavigation` | `boolean` | Whether the cell should support arrow key navigation even when the containing table uses tab keyboard navigation. Allows users to navigate between cells and rows with arrow keys while focus is on an interactive child element within the cell. |
| `children` | `ChildrenOrFunction<CellRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<CellRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `colSpan` | `number` | Indicates how many columns the data cell spans. |
| `focusMode` | `"cell" \| "child"` | Whether the cell or its first focusable child element should be focused when the cell is focused. Defaults to 'child' in arrow keyboard navigation mode and 'cell' in tab keyboard navigation mode. |
| `id` | `Key` | The unique id of the cell. |
| `ref` | `React.ForwardedRef<HTMLTableCellElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div" \| "td", CellRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `showSkeleton` | `boolean` | Whether to show a loading placeholder in place of the content. |
| `style` | `StyleOrFunction<CellRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `textValue` | `string` | A string representation of the cell's contents, used for features like typeahead. |

### Column

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `alignment` | `"center" \| "end" \| "start"` | How the content is aligned horizontally. |
| `allowsArrowNavigation` | `boolean` | Whether the column should support arrow key navigation even when the containing table uses tab keyboard navigation. Allows users to navigate between columns and rows with arrow keys while focus is on an interactive child element within the column header. |
| `allowsResizing` | `boolean` | Whether a user can drag the column's edge to resize it, in a table inside a `ResizableTableContainer`. |
| `allowsSorting` | `boolean` | Whether the column allows sorting. |
| `children` | `ChildrenOrFunction<ColumnRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<ColumnRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `defaultWidth` | `ColumnSize \| null` | The default width of the column. This prop only applies when the `<Table>` is wrapped in a `<ResizableTableContainer>`. |
| `focusMode` | `"cell" \| "child"` | Whether the column header or its first focusable child element should be focused when the column header is focused. Defaults to 'child' in arrow keyboard navigation mode and 'cell' in tab keyboard navigation mode. |
| `id` | `Key` | The unique id of the column. |
| `isRowHeader` | `boolean` | Whether a column is a [row header](https://www.w3.org/TR/wai-aria-1.1/#rowheader) and should be announced by assistive technology during row navigation. |
| `maxWidth` | `ColumnStaticSize \| null` | The maximum width of the column. This prop only applies when the `<Table>` is wrapped in a `<ResizableTableContainer>`. |
| `minWidth` | `ColumnStaticSize \| null` | The minimum width of the column. This prop only applies when the `<Table>` is wrapped in a `<ResizableTableContainer>`. |
| `ref` | `React.ForwardedRef<HTMLTableCellElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div" \| "th", ColumnRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `style` | `StyleOrFunction<ColumnRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `textValue` | `string` | A string representation of the column's contents, used for accessibility announcements. |
| `width` | `ColumnSize \| null` | The width of the column. This prop only applies when the `<Table>` is wrapped in a `<ResizableTableContainer>`. |

### ResizableTableContainer

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `children` | `React.ReactNode` | The children of the component. |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `onResize` | `(widths: Map<Key, ColumnSize>) => void` | Handler that is called when a user performs a column resize. Can be used with the width property on columns to put the column widths into a controlled state. |
| `onResizeEnd` | `(widths: Map<Key, ColumnSize>) => void` | Handler that is called after a user performs a column resize. Can be used to store the widths of columns for another future session. |
| `onResizeStart` | `(widths: Map<Key, ColumnSize>) => void` | Handler that is called when a user starts a column resize. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", undefined>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `style` | `React.CSSProperties` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. |

### Row

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `children` | `React.ReactNode \| ((item: TColumn) => React.ReactElement<unknown, string \| React.JSXElementConstructor<any>>)` | The cells within the row. Supports static items or a function for dynamic rendering. |
| `className` | `ClassNameOrFunction<RowRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `columns` | `Iterable<TColumn>` | A list of columns used when dynamically rendering cells. |
| `dependencies` | `readonly any[]` | Values that should invalidate the cell cache when using dynamic collections. |
| `disabledBehavior` | `DisabledBehavior` | Whether `disabledKeys` applies to all interactions, or only selection. |
| `download` | `string \| boolean` | Causes the browser to download the linked URL. A string may be provided to suggest a file name. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#download). |
| `hasChildItems` | `boolean` | Whether this row has children, even if not loaded yet. |
| `href` | `string` | A URL to link to. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#href). |
| `hrefLang` | `string` | Hints at the human language of the linked URL. See[MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#hreflang). |
| `id` | `Key` | The unique id of the row. |
| `isDisabled` | `boolean` | Whether the row is disabled. |
| `onAction` | `() => void` | Handler that is called when a user performs an action on the row. The exact user event depends on the collection's `selectionBehavior` prop and the interaction modality. |
| `onBlur` | `(e: React.FocusEvent<HTMLDivElement \| HTMLTableRowElement, Element>) => void` | Handler that is called when the element loses focus. |
| `onClick` | `(e: React.MouseEvent<FocusableElement, MouseEvent>) => void` | **Not recommended – use `onPress` instead.** `onClick` is an alias for `onPress` provided for compatibility with other libraries. `onPress` provides additional event details for non-mouse interactions. |
| `onFocus` | `(e: React.FocusEvent<HTMLDivElement \| HTMLTableRowElement, Element>) => void` | Handler that is called when the element receives focus. |
| `onFocusChange` | `(isFocused: boolean) => void` | Handler that is called when the element's focus status changes. |
| `onHoverChange` | `(isHovering: boolean) => void` | Handler that is called when the hover state changes. |
| `onHoverEnd` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction ends. |
| `onHoverStart` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction starts. |
| `onPress` | `(e: PressEvent) => void` | Handler that is called when the press is released over the target. |
| `onPressChange` | `(isPressed: boolean) => void` | Handler that is called when the press state changes. |
| `onPressEnd` | `(e: PressEvent) => void` | Handler that is called when a press interaction ends, either over the target or when the pointer leaves the target. |
| `onPressStart` | `(e: PressEvent) => void` | Handler that is called when a press interaction starts. |
| `onPressUp` | `(e: PressEvent) => void` | Handler that is called when a press is released over the target, regardless of whether it started on the target or not. |
| `ping` | `string` | A space-separated list of URLs to ping when the link is followed. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#ping). |
| `ref` | `React.ForwardedRef<HTMLTableRowElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `referrerPolicy` | `React.HTMLAttributeReferrerPolicy` | How much of the referrer to send when following the link. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#referrerpolicy). |
| `rel` | `string` | The relationship between the linked resource and the current page. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/rel). |
| `render` | `DOMRenderFunction<"div" \| "tr", RowRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `routerOptions` | `undefined` | Options for the configured client side router. |
| `style` | `StyleOrFunction<RowRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `target` | `React.HTMLAttributeAnchorTarget` | The target window for the link. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#target). |
| `textValue` | `string` | A string representation of the row's contents, used for features like typeahead. |
| `value` | `TColumn` | The object value that this row represents. When using dynamic collections, this is set automatically. |

### TableBody

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `children` | `React.ReactNode \| ((item: T) => React.ReactNode)` | The contents of the collection. |
| `className` | `ClassNameOrFunction<TableBodyRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `dependencies` | `readonly any[]` | Values that should invalidate the item cache when using dynamic collections. |
| `items` | `Iterable<T>` | Item objects in the collection. |
| `ref` | `React.ForwardedRef<HTMLTableSectionElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div" \| "tbody", TableBodyRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `renderEmptyState` | `(props: TableBodyRenderProps) => React.ReactNode` | Provides content to display when there are no rows in the table. |
| `style` | `StyleOrFunction<TableBodyRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |

### TableFooter

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `children` | `React.ReactNode \| ((item: T) => React.ReactNode)` | The contents of the collection. |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |
| `dependencies` | `readonly any[]` | Values that should invalidate the item cache when using dynamic collections. |
| `items` | `Iterable<T>` | Item objects in the collection. |
| `ref` | `React.ForwardedRef<HTMLTableSectionElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `style` | `React.CSSProperties` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. |

### TableHeader

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `children` | `React.ReactNode \| ((item: TColumn) => React.ReactElement<unknown, string \| React.JSXElementConstructor<any>>)` | A list of `Column(s)` or a function. If the latter, a list of columns must be provided using the `columns` prop. |
| `className` | `ClassNameOrFunction<TableHeaderRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `columns` | `Iterable<TColumn>` | A list of table columns. |
| `dependencies` | `readonly any[]` | Values that should invalidate the column cache when using dynamic collections. |
| `onHoverChange` | `(isHovering: boolean) => void` | Handler that is called when the hover state changes. |
| `onHoverEnd` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction ends. |
| `onHoverStart` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction starts. |
| `ref` | `React.ForwardedRef<HTMLTableSectionElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div" \| "thead", TableHeaderRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `style` | `StyleOrFunction<TableHeaderRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |

### TableLoadMoreItem

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `children` | `React.ReactNode` | The load more spinner to render when loading additional items. |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |
| `direction` | `"end" \| "start"` | The scroll direction that triggers load more. Use 'start' for reversed layouts where older content loads when scrolling toward the top. Default: `"end"` |
| `isLoading` | `boolean` | Whether or not the loading spinner should be rendered or not. |
| `onLoadMore` | `() => any` | Handler that is called when more items should be loaded, e.g. while scrolling near the bottom. |
| `ref` | `React.ForwardedRef<HTMLTableRowElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div" \| "tr", undefined>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `scrollOffset` | `number` | The amount of offset from the bottom of your scrollable region that should trigger load more. Uses a percentage value relative to the scroll body's client height. Load more is then triggered when your current scroll position's distance from the bottom of the currently loaded list of items is less than or equal to the provided value. (e.g. 1 = 100% of the scroll region's height). Default: `1` |
| `style` | `React.CSSProperties` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. |
