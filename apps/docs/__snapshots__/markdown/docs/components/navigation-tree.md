# NavigationTree

`NavigationTree` is a sidebar's list of links, which folds into groups and marks the current page.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/navigation-tree)
-   [React Aria](https://react-aria.adobe.com/NavigationTree)

```tsx
import { NavigationTree, NavigationTreeItem } from "@ui-kit.ai/components";

<nav aria-label="Docs">
  <NavigationTree
    aria-label="Pages"
    defaultExpandedKeys={["getting-started", "components"]}
    selectedRoute="#installation"
  >
    <NavigationTreeItem
      id="getting-started"
      title="Getting started"
      variant="category"
    >
      <NavigationTreeItem href="#introduction" title="Introduction" />
      <NavigationTreeItem href="#installation" title="Installation" />
    </NavigationTreeItem>
    <NavigationTreeItem id="components" title="Components" variant="category">
      <NavigationTreeItem href="#button" title="Button" />
      <NavigationTreeItem href="#card" title="Card" />
    </NavigationTreeItem>
  </NavigationTree>
</nav>
```

## Examples

### Count

```tsx
import { NavigationTree, NavigationTreeItem } from "@ui-kit.ai/components";

<NavigationTree aria-label="Repository" selectedRoute="#issues">
  <NavigationTreeItem href="#code" title="Code" />
  <NavigationTreeItem count={12} href="#issues" title="Issues" />
  <NavigationTreeItem count={3} href="#pull-requests" title="Pull requests" />
</NavigationTree>
```

### Icons

```tsx
import { IconBook, IconComponents, IconPalette } from "@tabler/icons-react";
import { NavigationTree, NavigationTreeItem } from "@ui-kit.ai/components";

<NavigationTree aria-label="Pages" selectedRoute="#docs">
  <NavigationTreeItem href="#docs" icon={<IconBook />} title="Docs" />
  <NavigationTreeItem
    href="#components"
    icon={<IconComponents />}
    title="Components"
  />
  <NavigationTreeItem href="#theme" icon={<IconPalette />} title="Theme" />
</NavigationTree>
```

### Nested

An item with no `href` folds when it's pressed. One with an `href` folds with its chevron.

```tsx
import { IconBook, IconComponents, IconForms, IconPalette } from "@tabler/icons-react";
import { NavigationTree, NavigationTreeItem } from "@ui-kit.ai/components";

<NavigationTree
  aria-label="Pages"
  defaultExpandedKeys={["components", "fields"]}
  selectedRoute="#text-field"
>
  <NavigationTreeItem href="#docs" icon={<IconBook />} title="Docs" />
  <NavigationTreeItem
    href="#components"
    icon={<IconComponents />}
    id="components"
    title="Components"
  >
    <NavigationTreeItem icon={<IconForms />} id="fields" title="Fields">
      <NavigationTreeItem href="#select" title="Select" />
      <NavigationTreeItem href="#text-field" title="TextField" />
    </NavigationTreeItem>
  </NavigationTreeItem>
  <NavigationTreeItem href="#theme" icon={<IconPalette />} title="Theme" />
</NavigationTree>
```

## Props

### NavigationTree

| Prop | Type | Description |
| --- | --- | --- |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `autoFocus` | `boolean \| FocusStrategy` | Whether to auto focus the gridlist or an option. |
| `children` | `React.ReactNode \| ((item: T) => React.ReactNode)` | The contents of the collection. |
| `className` | `ClassNameOrFunction<NavigationTreeRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `defaultExpandedKeys` | `Iterable<Key>` | The initial expanded keys in the collection (uncontrolled). |
| `dependencies` | `readonly any[]` | Values that should invalidate the item cache when using dynamic collections. |
| `disabledKeys` | `Iterable<Key>` | The item keys that are disabled. These items cannot be selected, focused, or otherwise interacted with. |
| `expandedKeys` | `Iterable<Key>` | The currently expanded keys in the collection (controlled). |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `items` | `Iterable<T>` | Item objects in the collection. |
| `onExpandedChange` | `(keys: Set<Key>) => any` | Handler that is called when items are expanded or collapsed. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", NavigationTreeRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `selectedRoute` | `string \| null` | The route that is currently selected, matched against each item's `href`. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<NavigationTreeRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |

Also takes the standard props of its element.

### NavigationTreeItem

| Prop | Type | Description |
| --- | --- | --- |
| `title` (required) | `string` | The item's text. |
| `aria-label` | `string` | An accessibility label for this tree item. |
| `children` | `React.ReactNode` | The items that fold under this one. |
| `className` | `ClassNameOrFunction<NavigationTreeItemRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `count` | `number` | A number at the end of the row, such as how many messages are unread. |
| `download` | `string \| boolean` | Causes the browser to download the linked URL. A string may be provided to suggest a file name. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#download). |
| `focusMode` | `"child" \| "row"` | Whether the row or its first focusable child element should be focused when the row is focused. Default: `"row"` |
| `hasChildItems` | `boolean` | Whether this item has children, even if not loaded yet. |
| `href` | `string` | A URL to link to. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#href). |
| `hrefLang` | `string` | Hints at the human language of the linked URL. See[MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#hreflang). |
| `icon` | `React.ReactNode` | A decorative icon before the title. |
| `id` | `Key` | The unique id of the tree row. |
| `isDisabled` | `boolean` | Whether the item is disabled. |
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
| `render` | `DOMRenderFunction<"div", NavigationTreeItemRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `routerOptions` | `undefined` | Options for the configured client side router. |
| `style` | `StyleOrFunction<NavigationTreeItemRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `target` | `React.HTMLAttributeAnchorTarget` | The target window for the link. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#target). |
| `variant` | `"category" \| "item"` | The item's visual style. A `category` is a small heading, and the items in it aren't indented. Default: `"item"` |

Also takes the standard props of its element.
