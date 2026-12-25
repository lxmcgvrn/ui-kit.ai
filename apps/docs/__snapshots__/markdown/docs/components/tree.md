# Tree

`Tree` is a list of rows that can nest inside one another, such as the files and folders of a project.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/tree)
-   [React Aria](https://react-aria.adobe.com/Tree)

```tsx
import { Tree, TreeItem, TreeItemContent, TreeItemText } from "@ui-kit.ai/components";

<Tree aria-label="Files" defaultExpandedKeys={["src"]}>
  <TreeItem id="src" textValue="src">
    <TreeItemContent>
      <TreeItemText>src</TreeItemText>
    </TreeItemContent>
    <TreeItem textValue="button.tsx">
      <TreeItemContent>
        <TreeItemText>button.tsx</TreeItemText>
      </TreeItemContent>
    </TreeItem>
    <TreeItem textValue="index.ts">
      <TreeItemContent>
        <TreeItemText>index.ts</TreeItemText>
      </TreeItemContent>
    </TreeItem>
  </TreeItem>
  <TreeItem id="docs" textValue="docs">
    <TreeItemContent>
      <TreeItemText>docs</TreeItemText>
    </TreeItemContent>
    <TreeItem textValue="button.mdx">
      <TreeItemContent>
        <TreeItemText>button.mdx</TreeItemText>
      </TreeItemContent>
    </TreeItem>
  </TreeItem>
  <TreeItem textValue="package.json">
    <TreeItemContent>
      <TreeItemText>package.json</TreeItemText>
    </TreeItemContent>
  </TreeItem>
</Tree>
```

## Examples

### Icons

```tsx
import { IconFile, IconFolder } from "@tabler/icons-react";
import { Tree, TreeItem, TreeItemContent, TreeItemText } from "@ui-kit.ai/components";

<Tree aria-label="Files" defaultExpandedKeys={["src"]}>
  <TreeItem id="src" textValue="src">
    <TreeItemContent>
      <IconFolder />
      <TreeItemText>src</TreeItemText>
    </TreeItemContent>
    <TreeItem textValue="button.tsx">
      <TreeItemContent>
        <IconFile />
        <TreeItemText>button.tsx</TreeItemText>
      </TreeItemContent>
    </TreeItem>
    <TreeItem textValue="index.ts">
      <TreeItemContent>
        <IconFile />
        <TreeItemText>index.ts</TreeItemText>
      </TreeItemContent>
    </TreeItem>
  </TreeItem>
  <TreeItem id="docs" textValue="docs">
    <TreeItemContent>
      <IconFolder />
      <TreeItemText>docs</TreeItemText>
    </TreeItemContent>
    <TreeItem textValue="button.mdx">
      <TreeItemContent>
        <IconFile />
        <TreeItemText>button.mdx</TreeItemText>
      </TreeItemContent>
    </TreeItem>
  </TreeItem>
  <TreeItem textValue="package.json">
    <TreeItemContent>
      <IconFile />
      <TreeItemText>package.json</TreeItemText>
    </TreeItemContent>
  </TreeItem>
</Tree>
```

### Selection

```tsx
import { Tree, TreeItem, TreeItemContent, TreeItemText } from "@ui-kit.ai/components";

<Tree
  aria-label="Files"
  defaultExpandedKeys={["src"]}
  defaultSelectedKeys={["docs"]}
  selectionMode="multiple"
>
  <TreeItem id="src" textValue="src">
    <TreeItemContent>
      <TreeItemText>src</TreeItemText>
    </TreeItemContent>
    <TreeItem textValue="button.tsx">
      <TreeItemContent>
        <TreeItemText>button.tsx</TreeItemText>
      </TreeItemContent>
    </TreeItem>
    <TreeItem textValue="index.ts">
      <TreeItemContent>
        <TreeItemText>index.ts</TreeItemText>
      </TreeItemContent>
    </TreeItem>
  </TreeItem>
  <TreeItem id="docs" textValue="docs">
    <TreeItemContent>
      <TreeItemText>docs</TreeItemText>
    </TreeItemContent>
    <TreeItem textValue="button.mdx">
      <TreeItemContent>
        <TreeItemText>button.mdx</TreeItemText>
      </TreeItemContent>
    </TreeItem>
  </TreeItem>
  <TreeItem textValue="package.json">
    <TreeItemContent>
      <TreeItemText>package.json</TreeItemText>
    </TreeItemContent>
  </TreeItem>
</Tree>
```

### Sections

```tsx
import { Tree, TreeHeader, TreeItem, TreeItemContent, TreeItemText, TreeSection } from "@ui-kit.ai/components";

<Tree aria-label="Files" defaultExpandedKeys={["src"]}>
  <TreeSection>
    <TreeHeader>Components</TreeHeader>
    <TreeItem id="src" textValue="src">
      <TreeItemContent>
        <TreeItemText>src</TreeItemText>
      </TreeItemContent>
      <TreeItem textValue="button.tsx">
        <TreeItemContent>
          <TreeItemText>button.tsx</TreeItemText>
        </TreeItemContent>
      </TreeItem>
    </TreeItem>
    <TreeItem textValue="package.json">
      <TreeItemContent>
        <TreeItemText>package.json</TreeItemText>
      </TreeItemContent>
    </TreeItem>
  </TreeSection>
  <TreeSection>
    <TreeHeader>Docs</TreeHeader>
    <TreeItem id="pages" textValue="pages">
      <TreeItemContent>
        <TreeItemText>pages</TreeItemText>
      </TreeItemContent>
      <TreeItem textValue="button.mdx">
        <TreeItemContent>
          <TreeItemText>button.mdx</TreeItemText>
        </TreeItemContent>
      </TreeItem>
    </TreeItem>
  </TreeSection>
</Tree>
```

### Disabled rows

```tsx
import { Tree, TreeItem, TreeItemContent, TreeItemText } from "@ui-kit.ai/components";

<Tree aria-label="Files" defaultExpandedKeys={["src"]} disabledKeys={["docs"]}>
  <TreeItem id="src" textValue="src">
    <TreeItemContent>
      <TreeItemText>src</TreeItemText>
    </TreeItemContent>
    <TreeItem textValue="button.tsx">
      <TreeItemContent>
        <TreeItemText>button.tsx</TreeItemText>
      </TreeItemContent>
    </TreeItem>
    <TreeItem textValue="index.ts">
      <TreeItemContent>
        <TreeItemText>index.ts</TreeItemText>
      </TreeItemContent>
    </TreeItem>
  </TreeItem>
  <TreeItem id="docs" textValue="docs">
    <TreeItemContent>
      <TreeItemText>docs</TreeItemText>
    </TreeItemContent>
    <TreeItem textValue="button.mdx">
      <TreeItemContent>
        <TreeItemText>button.mdx</TreeItemText>
      </TreeItemContent>
    </TreeItem>
  </TreeItem>
  <TreeItem textValue="package.json">
    <TreeItemContent>
      <TreeItemText>package.json</TreeItemText>
    </TreeItemContent>
  </TreeItem>
</Tree>
```

### Loading more

`onLoadMore` can run again before more rows arrive, so return early while they are still loading.

```tsx
import { Loader, Tree, TreeItem, TreeItemContent, TreeItemText, TreeLoadMoreItem } from "@ui-kit.ai/components";
import { useState, useTransition } from "react";
import { Collection as RACCollection } from "react-aria-components";

const loadNextPage = () =>
  new Promise((resolve) => {
    setTimeout(resolve, 1000);
  });

export default function TreeLoadMore() {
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
    <Tree
      aria-label="Projects"
      className="h-52 overflow-auto"
      defaultExpandedKeys={["issues"]}
    >
      <TreeItem id="issues" textValue="Issues">
        <TreeItemContent>
          <TreeItemText>Issues</TreeItemText>
        </TreeItemContent>
        <RACCollection items={issues}>
          {({ title }) => (
            <TreeItem textValue={title}>
              <TreeItemContent>
                <TreeItemText>{title}</TreeItemText>
              </TreeItemContent>
            </TreeItem>
          )}
        </RACCollection>
        <TreeLoadMoreItem isLoading={isLoading} onLoadMore={onLoadMore}>
          <Loader /> Loading more…
        </TreeLoadMoreItem>
      </TreeItem>
    </Tree>
  );
}
```

## Props

### Tree

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `autoFocus` | `boolean \| FocusStrategy` | Whether to auto focus the gridlist or an option. |
| `children` | `React.ReactNode \| ((item: T) => React.ReactNode)` | The contents of the collection. |
| `className` | `ClassNameOrFunction<TreeRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `defaultExpandedKeys` | `Iterable<Key>` | The initial expanded keys in the collection (uncontrolled). |
| `defaultSelectedKeys` | `"all" \| Iterable<Key>` | The initial selected keys in the collection (uncontrolled). |
| `dependencies` | `readonly any[]` | Values that should invalidate the item cache when using dynamic collections. |
| `disabledBehavior` | `DisabledBehavior` | Whether `disabledKeys` applies to all interactions, or only selection. Default: `"all"` |
| `disabledKeys` | `Iterable<Key>` | The item keys that are disabled. These items cannot be selected, focused, or otherwise interacted with. |
| `disallowEmptySelection` | `boolean` | Whether the collection allows empty selection. |
| `dragAndDropHooks` | `DragAndDropHooks<NoInfer<T>>` | The drag and drop hooks returned by `useDragAndDrop` used to enable drag and drop behavior for the Tree. |
| `escapeKeyBehavior` | `"clearSelection" \| "none"` | Whether pressing the escape key should clear selection in the grid list or not. Most experiences should not modify this option as it eliminates a keyboard user's ability to easily clear selection. Only use if the escape key is being handled externally or should not trigger selection clearing contextually. Default: `"clearSelection"` |
| `expandedKeys` | `Iterable<Key>` | The currently expanded keys in the collection (controlled). |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `items` | `Iterable<T>` | Item objects in the collection. |
| `keyboardNavigationBehavior` | `"arrow" \| "tab"` | Whether keyboard navigation to focusable elements within grid list items is via the left/right arrow keys or the tab key. Default: `"arrow"` |
| `onAction` | `(key: Key) => void` | Handler that is called when a user performs an action on an item. The exact user event depends on the collection's `selectionBehavior` prop and the interaction modality. |
| `onExpandedChange` | `(keys: Set<Key>) => any` | Handler that is called when items are expanded or collapsed. |
| `onSelectionChange` | `(keys: Selection) => void` | Handler that is called when the selection changes. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", TreeRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `renderEmptyState` | `(props: TreeEmptyStateRenderProps) => React.ReactNode` | Provides content to display when there are no items in the list. |
| `selectedKeys` | `"all" \| Iterable<Key>` | The currently selected keys in the collection (controlled). |
| `selectionBehavior` | `SelectionBehavior` | How multiple selection should behave in the tree. Default: `"toggle"` |
| `selectionMode` | `SelectionMode` | The type of selection that is allowed in the collection. |
| `shouldSelectOnPressUp` | `boolean` | Whether selection should occur on press up instead of press down. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<TreeRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |

### TreeSection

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

### TreeHeader

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `children` | `React.ReactNode` | The children of the component. |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", undefined>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `style` | `React.CSSProperties` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. |

### TreeItem

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `children` (required) | `React.ReactNode` | The content of the tree item along with any nested children. Supports static nested tree items or use of a Collection to dynamically render nested tree items. |
| `textValue` (required) | `string` | A string representation of the tree item's contents, used for features like typeahead. |
| `allowsArrowNavigation` | `boolean` | Whether the row should support arrow key navigation even when the containing collection uses tab keyboard navigation. Allows users to navigate between rows with arrow keys while focus is on an interactive child element within the row. |
| `aria-label` | `string` | An accessibility label for this tree item. |
| `className` | `ClassNameOrFunction<TreeItemRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `download` | `string \| boolean` | Causes the browser to download the linked URL. A string may be provided to suggest a file name. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#download). |
| `focusMode` | `"child" \| "row"` | Whether the row or its first focusable child element should be focused when the row is focused. Default: `"row"` |
| `hasChildItems` | `boolean` | Whether this item has children, even if not loaded yet. |
| `href` | `string` | A URL to link to. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#href). |
| `hrefLang` | `string` | Hints at the human language of the linked URL. See[MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#hreflang). |
| `id` | `Key` | The unique id of the tree row. |
| `isDisabled` | `boolean` | Whether the item is disabled. |
| `onAction` | `() => void` | Handler that is called when a user performs an action on this tree item. The exact user event depends on the collection's `selectionBehavior` prop and the interaction modality. |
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
| `render` | `DOMRenderFunction<"div", TreeItemRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `routerOptions` | `undefined` | Options for the configured client side router. |
| `style` | `StyleOrFunction<TreeItemRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `target` | `React.HTMLAttributeAnchorTarget` | The target window for the link. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#target). |
| `value` | `T` | The object value that this tree item represents. When using dynamic collections, this is set automatically. |

### TreeItemContent

| Prop | Type | Description |
| --- | --- | --- |
| `children` (required) | `React.ReactNode` | The row's `TreeItemText`, and any icon or button beside it. |

### TreeItemText

Takes any prop of [the `<span>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span), such as `className`, `role`, `tabIndex` or `onClick`.

### TreeLoadMoreItem

| Prop | Type | Description |
| --- | --- | --- |
| `children` | `ChildrenOrFunction<TreeLoadMoreItemRenderProps>` | The load more spinner to render when loading additional items. |
| `className` | `ClassNameOrFunction<TreeLoadMoreItemRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `isLoading` | `boolean` | Whether or not the loading spinner should be rendered or not. |
| `onLoadMore` | `() => any` | Handler that is called when more items should be loaded, e.g. while scrolling near the bottom. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", TreeLoadMoreItemRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `scrollOffset` | `number` | The amount of offset from the bottom of your scrollable region that should trigger load more. Uses a percentage value relative to the scroll body's client height. Load more is then triggered when your current scroll position's distance from the bottom of the currently loaded list of items is less than or equal to the provided value. (e.g. 1 = 100% of the scroll region's height). Default: `1` |
| `style` | `StyleOrFunction<TreeLoadMoreItemRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
