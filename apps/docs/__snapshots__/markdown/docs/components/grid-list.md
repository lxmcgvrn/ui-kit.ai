# GridList

`GridList` is a list of rows like a [`ListBox`](https://ui-kit.ai/docs/components/list-box), but each row can also hold buttons and other controls.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/grid-list)
-   [React Aria](https://react-aria.adobe.com/GridList)

```tsx
import { IconDownload, IconFileTypePdf, IconFileTypePng, IconFileTypeSvg } from "@tabler/icons-react";
import { Button, GridList, GridListItem, GridListItemText } from "@ui-kit.ai/components";

<GridList aria-label="Files">
  <GridListItem textValue="Release notes.pdf">
    <IconFileTypePdf />
    <GridListItemText>Release notes.pdf</GridListItemText>
    <Button aria-label="Download Release notes.pdf" isIcon variant="tertiary">
      <IconDownload />
    </Button>
  </GridListItem>
  <GridListItem textValue="Logo.svg">
    <IconFileTypeSvg />
    <GridListItemText>Logo.svg</GridListItemText>
    <Button aria-label="Download Logo.svg" isIcon variant="tertiary">
      <IconDownload />
    </Button>
  </GridListItem>
  <GridListItem textValue="Homepage.png">
    <IconFileTypePng />
    <GridListItemText>Homepage.png</GridListItemText>
    <Button aria-label="Download Homepage.png" isIcon variant="tertiary">
      <IconDownload />
    </Button>
  </GridListItem>
</GridList>
```

## Examples

### Selection

```tsx
import { GridList, GridListItem, GridListItemText } from "@ui-kit.ai/components";

<GridList
  aria-label="Files"
  defaultSelectedKeys={["logo"]}
  selectionMode="multiple"
>
  <GridListItem id="notes" textValue="Release notes.pdf">
    <GridListItemText>Release notes.pdf</GridListItemText>
  </GridListItem>
  <GridListItem id="logo" textValue="Logo.svg">
    <GridListItemText>Logo.svg</GridListItemText>
  </GridListItem>
  <GridListItem id="homepage" textValue="Homepage.png">
    <GridListItemText>Homepage.png</GridListItemText>
  </GridListItem>
</GridList>
```

### Links

```tsx
import { IconExternalLink } from "@tabler/icons-react";
import { GridList, GridListItem, GridListItemText } from "@ui-kit.ai/components";

<GridList aria-label="Built with">
  <GridListItem
    href="https://react-aria.adobe.com"
    target="_blank"
    textValue="React Aria"
  >
    <GridListItemText>React Aria</GridListItemText>
    <IconExternalLink />
  </GridListItem>
  <GridListItem
    href="https://tailwindcss.com"
    target="_blank"
    textValue="Tailwind CSS"
  >
    <GridListItemText>Tailwind CSS</GridListItemText>
    <IconExternalLink />
  </GridListItem>
  <GridListItem
    href="https://tabler.io/icons"
    target="_blank"
    textValue="Tabler Icons"
  >
    <GridListItemText>Tabler Icons</GridListItemText>
    <IconExternalLink />
  </GridListItem>
</GridList>
```

### Sections

```tsx
import { GridList, GridListHeader, GridListItem, GridListItemText, GridListSection } from "@ui-kit.ai/components";

<GridList aria-label="Files">
  <GridListSection>
    <GridListHeader>Today</GridListHeader>
    <GridListItem textValue="Release notes.pdf">
      <GridListItemText>Release notes.pdf</GridListItemText>
    </GridListItem>
    <GridListItem textValue="Logo.svg">
      <GridListItemText>Logo.svg</GridListItemText>
    </GridListItem>
  </GridListSection>
  <GridListSection>
    <GridListHeader>Yesterday</GridListHeader>
    <GridListItem textValue="Homepage.png">
      <GridListItemText>Homepage.png</GridListItemText>
    </GridListItem>
    <GridListItem textValue="Icons.zip">
      <GridListItemText>Icons.zip</GridListItemText>
    </GridListItem>
  </GridListSection>
</GridList>
```

### Grid

```tsx
import { IconFileTypePdf, IconFileTypePng, IconFileTypeSvg } from "@tabler/icons-react";
import { GridList, GridListItem, GridListItemText } from "@ui-kit.ai/components";

<GridList aria-label="Files" className="grid grid-cols-3 gap-2" layout="grid">
  <GridListItem
    className="border-lo-contrast flex-col border p-3"
    textValue="Notes"
  >
    <IconFileTypePdf />
    <GridListItemText>Notes</GridListItemText>
  </GridListItem>
  <GridListItem
    className="border-lo-contrast flex-col border p-3"
    textValue="Logo"
  >
    <IconFileTypeSvg />
    <GridListItemText>Logo</GridListItemText>
  </GridListItem>
  <GridListItem
    className="border-lo-contrast flex-col border p-3"
    textValue="Homepage"
  >
    <IconFileTypePng />
    <GridListItemText>Homepage</GridListItemText>
  </GridListItem>
</GridList>
```

### Disabled rows

```tsx
import { GridList, GridListItem, GridListItemText } from "@ui-kit.ai/components";

<GridList aria-label="Files" disabledKeys={["logo"]} selectionMode="multiple">
  <GridListItem id="notes" textValue="Release notes.pdf">
    <GridListItemText>Release notes.pdf</GridListItemText>
  </GridListItem>
  <GridListItem id="logo" textValue="Logo.svg">
    <GridListItemText>Logo.svg</GridListItemText>
  </GridListItem>
  <GridListItem id="homepage" textValue="Homepage.png">
    <GridListItemText>Homepage.png</GridListItemText>
  </GridListItem>
</GridList>
```

### Loading more

`onLoadMore` can run again before more rows arrive, so return early while they are still loading.

```tsx
import { GridList, GridListItem, GridListItemText, GridListLoadMoreItem, Loader } from "@ui-kit.ai/components";
import { useState, useTransition } from "react";
import { Collection as RACCollection } from "react-aria-components";

const loadNextPage = () =>
  new Promise((resolve) => {
    setTimeout(resolve, 1000);
  });

export default function GridListLoadMore() {
  const [count, setCount] = useState(20);
  const [isLoading, startLoading] = useTransition();
  const issues = Array.from({ length: count }, (_, index) => ({
    id: index + 1,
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
    <GridList aria-label="Issues" className="h-52 overflow-auto">
      <RACCollection items={issues}>
        {({ title }) => (
          <GridListItem textValue={title}>
            <GridListItemText>{title}</GridListItemText>
          </GridListItem>
        )}
      </RACCollection>
      <GridListLoadMoreItem isLoading={isLoading} onLoadMore={onLoadMore}>
        <Loader /> Loading more…
      </GridListLoadMoreItem>
    </GridList>
  );
}
```

## Props

### GridList

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `autoFocus` | `boolean \| FocusStrategy` | Whether to auto focus the gridlist or an option. |
| `children` | `React.ReactNode \| ((item: T) => React.ReactNode)` | The contents of the collection. |
| `className` | `ClassNameOrFunction<GridListRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `defaultSelectedKeys` | `"all" \| Iterable<Key>` | The initial selected keys in the collection (uncontrolled). |
| `dependencies` | `readonly any[]` | Values that should invalidate the item cache when using dynamic collections. |
| `disabledBehavior` | `DisabledBehavior` | Whether `disabledKeys` applies to all interactions, or only selection. Default: `"all"` |
| `disabledKeys` | `Iterable<Key>` | The item keys that are disabled. These items cannot be selected, focused, or otherwise interacted with. |
| `disallowEmptySelection` | `boolean` | Whether the collection allows empty selection. |
| `disallowTypeAhead` | `boolean` | Whether typeahead navigation is disabled. Default: `false` |
| `dragAndDropHooks` | `DragAndDropHooks<NoInfer<T>>` | The drag and drop hooks returned by `useDragAndDrop` used to enable drag and drop behavior for the GridList. |
| `escapeKeyBehavior` | `"clearSelection" \| "none"` | Whether pressing the escape key should clear selection in the grid list or not. Most experiences should not modify this option as it eliminates a keyboard user's ability to easily clear selection. Only use if the escape key is being handled externally or should not trigger selection clearing contextually. Default: `"clearSelection"` |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `items` | `Iterable<T>` | Item objects in the collection. |
| `keyboardNavigationBehavior` | `"arrow" \| "tab"` | Whether keyboard navigation to focusable elements within grid list items is via the left/right arrow keys or the tab key. Default: `"arrow"` |
| `layout` | `"grid" \| "stack"` | Whether the items are arranged in a stack or grid. Default: `"stack"` |
| `onAction` | `(key: Key) => void` | Handler that is called when a user performs an action on an item. The exact user event depends on the collection's `selectionBehavior` prop and the interaction modality. |
| `onSelectionChange` | `(keys: Selection) => void` | Handler that is called when the selection changes. |
| `orientation` | `Orientation` | The primary orientation of the items. Usually this is the direction that the collection scrolls. Default: `"vertical"` |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", GridListRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `renderEmptyState` | `(props: GridListRenderProps) => React.ReactNode` | Provides content to display when there are no items in the list. |
| `selectedKeys` | `"all" \| Iterable<Key>` | The currently selected keys in the collection (controlled). |
| `selectionBehavior` | `SelectionBehavior` | How multiple selection should behave in the collection. Default: `"toggle"` |
| `selectionMode` | `SelectionMode` | The type of selection that is allowed in the collection. |
| `shouldSelectOnPressUp` | `boolean` | Whether selection should occur on press up instead of press down. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<GridListRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `UNSTABLE_focusOnEntry` | `"first" \| "last"` | Which item in the collection to focus when tabbing into the collection. Overrides default roving tab index like behavior. |

### GridListSection

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `aria-label` | `string` | An accessibility label for the section. |
| `children` | `React.ReactNode \| ((item: T) => React.ReactElement<unknown, string \| React.JSXElementConstructor<any>>)` | Static child items or a function to render children. |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |
| `dependencies` | `readonly any[]` | Values that should invalidate the item cache when using dynamic collections. |
| `id` | `Key` | The unique id of the section. |
| `items` | `Iterable<T>` | Item objects in the section. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", undefined>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `style` | `React.CSSProperties` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. |
| `value` | `T` | The object value that this section represents. When using dynamic collections, this is set automatically. |

### GridListHeader

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `children` | `React.ReactNode` | The children of the component. |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `render` | `DOMRenderFunction<"div", undefined>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `style` | `React.CSSProperties` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. |

### GridListItem

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `allowsArrowNavigation` | `boolean` | Whether the row should support arrow key navigation even when the containing collection uses tab keyboard navigation. Allows users to navigate between rows with arrow keys while focus is on an interactive child element within the row. |
| `children` | `ChildrenOrFunction<GridListItemRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<GridListItemRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `download` | `string \| boolean` | Causes the browser to download the linked URL. A string may be provided to suggest a file name. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#download). |
| `focusMode` | `"child" \| "row"` | Whether the row or its first focusable child element should be focused when navigating to the row. Defaults to 'row'. |
| `href` | `string` | A URL to link to. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#href). |
| `hrefLang` | `string` | Hints at the human language of the linked URL. See[MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#hreflang). |
| `id` | `Key` | The unique id of the item. |
| `isDisabled` | `boolean` | Whether the item is disabled. |
| `onAction` | `() => void` | Handler that is called when a user performs an action on the item. The exact user event depends on the collection's `selectionBehavior` prop and the interaction modality. |
| `onBlur` | `(e: React.FocusEvent<HTMLDivElement, Element>) => void` | Handler that is called when the element loses focus. |
| `onClick` | `(e: React.MouseEvent<FocusableElement, MouseEvent>) => void` | **Not recommended – use `onPress` instead.** `onClick` is an alias for `onPress` provided for compatibility with other libraries. `onPress` provides additional event details for non-mouse interactions. |
| `onFocus` | `(e: React.FocusEvent<HTMLDivElement, Element>) => void` | Handler that is called when the element receives focus. |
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
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `referrerPolicy` | `React.HTMLAttributeReferrerPolicy` | How much of the referrer to send when following the link. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#referrerpolicy). |
| `rel` | `string` | The relationship between the linked resource and the current page. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/rel). |
| `render` | `DOMRenderFunction<"div", GridListItemRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `routerOptions` | `undefined` | Options for the configured client side router. |
| `style` | `StyleOrFunction<GridListItemRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `target` | `React.HTMLAttributeAnchorTarget` | The target window for the link. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#target). |
| `textValue` | `string` | A string representation of the item's contents, used for features like typeahead. |
| `value` | `T` | The object value that this item represents. When using dynamic collections, this is set automatically. |

### GridListItemText

Takes any prop of [the `<span>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span), such as `className`, `role`, `tabIndex` or `onClick`.

### GridListLoadMoreItem

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `children` | `React.ReactNode` | The load more spinner to render when loading additional items. |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |
| `isLoading` | `boolean` | Whether or not the loading spinner should be rendered or not. |
| `onLoadMore` | `() => any` | Handler that is called when more items should be loaded, e.g. while scrolling near the bottom. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", undefined>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `scrollOffset` | `number` | The amount of offset from the bottom of your scrollable region that should trigger load more. Uses a percentage value relative to the scroll body's client height. Load more is then triggered when your current scroll position's distance from the bottom of the currently loaded list of items is less than or equal to the provided value. (e.g. 1 = 100% of the scroll region's height). Default: `1` |
| `style` | `React.CSSProperties` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. |
