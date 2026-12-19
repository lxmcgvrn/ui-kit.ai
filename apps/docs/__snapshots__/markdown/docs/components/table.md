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
import { LucideChevronLeft, LucideChevronRight, LucideChevronsLeft, LucideChevronsRight } from "lucide-react";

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
        <LucideChevronsLeft />
      </Button>
      <Button aria-label="Previous page" isIcon variant="tertiary">
        <LucideChevronLeft />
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
        <LucideChevronRight />
      </Button>
      <Button aria-label="Last page" isIcon variant="tertiary">
        <LucideChevronsRight />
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
| `className` | `ClassNameOrFunction<TableRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. Default: `"react-aria-Table"` |
| `defaultExpandedKeys` | `Iterable<Key>` | The initial expanded keys in the collection (uncontrolled). |
| `defaultSelectedKeys` | `Iterable<Key> \| "all"` | The initial selected keys in the collection (uncontrolled). |
| `disabledBehavior` | `DisabledBehavior` | Whether `disabledKeys` applies to all interactions, or only selection. Default: `"all"` |
| `disabledKeys` | `Iterable<Key>` | A list of row keys to disable. |
| `disallowEmptySelection` | `boolean` | Whether the collection allows empty selection. |
| `dragAndDropHooks` | `DragAndDropHooks` | The drag and drop hooks returned by `useDragAndDrop` used to enable drag and drop behavior for the Table. |
| `escapeKeyBehavior` | `"none" \| "clearSelection"` | Whether pressing the escape key should clear selection in the table or not. Most experiences should not modify this option as it eliminates a keyboard user's ability to easily clear selection. Only use if the escape key is being handled externally or should not trigger selection clearing contextually. Default: `"clearSelection"` |
| `expandedKeys` | `Iterable<Key>` | The currently expanded keys in the collection (controlled). |
| `isCompact` | `boolean` | Whether to remove the padding before the first column and after the last, to line the table up with the content around it. |
| `keyboardNavigationBehavior` | `"arrow" \| "tab"` | Whether keyboard navigation to focusable elements within the cells is via the left/right arrow keys or the tab key. Default: `"arrow"` |
| `onExpandedChange` | `(keys: Set<Key>) => any` | Handler that is called when items are expanded or collapsed. |
| `onRowAction` | `(key: Key) => void` | Handler that is called when a user performs an action on the row. |
| `onSelectionChange` | `(keys: Selection) => void` | Handler that is called when the selection changes. |
| `onSortChange` | `(descriptor: SortDescriptor) => any` | Handler that is called when the sorted column or direction changes. |
| `render` | `DOMRenderFunction<"div" \| "table", TableRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `selectedKeys` | `Iterable<Key> \| "all"` | The currently selected keys in the collection (controlled). |
| `selectionBehavior` | `SelectionBehavior` | How multiple selection should behave in the collection. Default: `"toggle"` |
| `selectionMode` | `SelectionMode` | The type of selection that is allowed in the collection. |
| `shouldSelectOnPressUp` | `boolean` | Whether selection should occur on press up instead of press down. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `sortDescriptor` | `SortDescriptor` | The current sorted column and direction. |
| `style` | `StyleOrFunction<TableRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `treeColumn` | `Key` | The id of the column that displays hierarchical data. |

Also takes the [attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes) and events that every element does.

### Cell

| Prop | Type | Description |
| --- | --- | --- |
| `alignment` | `"center" \| "start" \| "end"` | How the content is aligned horizontally. |
| `allowsArrowNavigation` | `boolean` | Whether the cell should support arrow key navigation even when the containing table uses tab keyboard navigation. Allows users to navigate between cells and rows with arrow keys while focus is on an interactive child element within the cell. |
| `children` | `ChildrenOrFunction<CellRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<CellRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. Default: `"react-aria-Cell"` |
| `colSpan` | `number` | Indicates how many columns the data cell spans. |
| `focusMode` | `"child" \| "cell"` | Whether the cell or its first focusable child element should be focused when the cell is focused. Defaults to 'child' in arrow keyboard navigation mode and 'cell' in tab keyboard navigation mode. |
| `id` | `Key` | The unique id of the cell. |
| `render` | `DOMRenderFunction<"div" \| "td", CellRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `showSkeleton` | `boolean` | Whether to show a loading placeholder in place of the content. |
| `style` | `StyleOrFunction<CellRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `textValue` | `string` | A string representation of the cell's contents, used for features like typeahead. |

Also takes the [attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes) and events that every element does.

### Column

| Prop | Type | Description |
| --- | --- | --- |
| `alignment` | `"center" \| "start" \| "end"` | How the content is aligned horizontally. |
| `allowsArrowNavigation` | `boolean` | Whether the column should support arrow key navigation even when the containing table uses tab keyboard navigation. Allows users to navigate between columns and rows with arrow keys while focus is on an interactive child element within the column header. |
| `allowsSorting` | `boolean` | Whether the column allows sorting. |
| `children` | `ChildrenOrFunction<ColumnRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<ColumnRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. Default: `"react-aria-Column"` |
| `defaultWidth` | `ColumnSize \| null` | The default width of the column. This prop only applies when the `<Table>` is wrapped in a `<ResizableTableContainer>`. |
| `focusMode` | `"child" \| "cell"` | Whether the column header or its first focusable child element should be focused when the column header is focused. Defaults to 'child' in arrow keyboard navigation mode and 'cell' in tab keyboard navigation mode. |
| `id` | `Key` | The unique id of the column. |
| `isRowHeader` | `boolean` | Whether a column is a [row header](https://www.w3.org/TR/wai-aria-1.1/#rowheader) and should be announced by assistive technology during row navigation. |
| `maxWidth` | `ColumnStaticSize \| null` | The maximum width of the column. This prop only applies when the `<Table>` is wrapped in a `<ResizableTableContainer>`. |
| `minWidth` | `ColumnStaticSize \| null` | The minimum width of the column. This prop only applies when the `<Table>` is wrapped in a `<ResizableTableContainer>`. |
| `render` | `DOMRenderFunction<"div" \| "th", ColumnRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `style` | `StyleOrFunction<ColumnRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `textValue` | `string` | A string representation of the column's contents, used for accessibility announcements. |
| `width` | `ColumnSize \| null` | The width of the column. This prop only applies when the `<Table>` is wrapped in a `<ResizableTableContainer>`. |

Also takes the [attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes) and events that every element does.

### ResizableTableContainer

| Prop | Type | Description |
| --- | --- | --- |
| `children` | `React.ReactNode` | The children of the component. |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. Default: `"react-aria-ResizableTableContainer"` |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `onResize` | `(widths: Map<Key, ColumnSize>) => void` | Handler that is called when a user performs a column resize. Can be used with the width property on columns to put the column widths into a controlled state. |
| `onResizeEnd` | `(widths: Map<Key, ColumnSize>) => void` | Handler that is called after a user performs a column resize. Can be used to store the widths of columns for another future session. |
| `onResizeStart` | `(widths: Map<Key, ColumnSize>) => void` | Handler that is called when a user starts a column resize. |
| `render` | `DOMRenderFunction<"div", undefined>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `style` | `React.CSSProperties` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. |

Also takes the [attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes) and events that every element does.

### Row

| Prop | Type | Description |
| --- | --- | --- |
| `children` | `React.ReactNode \| ((item: TColumn) => React.ReactElement<unknown, string \| React.JSXElementConstructor<any>>)` | The cells within the row. Supports static items or a function for dynamic rendering. |
| `className` | `ClassNameOrFunction<RowRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. Default: `"react-aria-Row"` |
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
| `referrerPolicy` | `React.HTMLAttributeReferrerPolicy` | How much of the referrer to send when following the link. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#referrerpolicy). |
| `rel` | `string` | The relationship between the linked resource and the current page. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/rel). |
| `render` | `DOMRenderFunction<"div" \| "tr", RowRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `routerOptions` | `undefined` | Options for the configured client side router. |
| `style` | `StyleOrFunction<RowRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `target` | `React.HTMLAttributeAnchorTarget` | The target window for the link. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#target). |
| `textValue` | `string` | A string representation of the row's contents, used for features like typeahead. |
| `value` | `TColumn` | The object value that this row represents. When using dynamic collections, this is set automatically. |

Also takes the [attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes) and events that every element does.

### TableBody

| Prop | Type | Description |
| --- | --- | --- |
| `children` | `React.ReactNode \| ((item: T) => React.ReactNode)` | The contents of the collection. |
| `className` | `ClassNameOrFunction<TableBodyRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. Default: `"react-aria-TableBody"` |
| `dependencies` | `readonly any[]` | Values that should invalidate the item cache when using dynamic collections. |
| `items` | `Iterable<T>` | Item objects in the collection. |
| `render` | `DOMRenderFunction<"div" \| "tbody", TableBodyRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `renderEmptyState` | `(props: TableBodyRenderProps) => React.ReactNode` | Provides content to display when there are no rows in the table. |
| `style` | `StyleOrFunction<TableBodyRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |

Also takes the [attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes) and events that every element does.

### TableHeader

| Prop | Type | Description |
| --- | --- | --- |
| `children` | `React.ReactNode \| ((item: TColumn) => React.ReactElement<unknown, string \| React.JSXElementConstructor<any>>)` | A list of `Column(s)` or a function. If the latter, a list of columns must be provided using the `columns` prop. |
| `className` | `ClassNameOrFunction<TableHeaderRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. Default: `"react-aria-TableHeader"` |
| `columns` | `Iterable<TColumn>` | A list of table columns. |
| `dependencies` | `readonly any[]` | Values that should invalidate the column cache when using dynamic collections. |
| `onHoverChange` | `(isHovering: boolean) => void` | Handler that is called when the hover state changes. |
| `onHoverEnd` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction ends. |
| `onHoverStart` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction starts. |
| `render` | `DOMRenderFunction<"div" \| "thead", TableHeaderRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `style` | `StyleOrFunction<TableHeaderRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |

Also takes the [attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes) and events that every element does.
