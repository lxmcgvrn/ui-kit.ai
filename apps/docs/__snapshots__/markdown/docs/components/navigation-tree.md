# NavigationTree

`NavigationTree` is a sidebar's list of links, in sections or nested, with the current page marked.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/navigation-tree)
-   [React Aria](https://react-aria.adobe.com/NavigationTree)

```tsx
import { NavigationTree, NavigationTreeHeader, NavigationTreeItem, NavigationTreeItemContent, NavigationTreeItemLink, NavigationTreeSection } from "@ui-kit.ai/components";

<nav aria-label="Docs">
  <NavigationTree aria-label="Pages" selectedRoute="#installation">
    <NavigationTreeSection>
      <NavigationTreeHeader>Getting started</NavigationTreeHeader>
      <NavigationTreeItem href="#introduction" textValue="Introduction">
        <NavigationTreeItemContent>
          <NavigationTreeItemLink>Introduction</NavigationTreeItemLink>
        </NavigationTreeItemContent>
      </NavigationTreeItem>
      <NavigationTreeItem href="#installation" textValue="Installation">
        <NavigationTreeItemContent>
          <NavigationTreeItemLink>Installation</NavigationTreeItemLink>
        </NavigationTreeItemContent>
      </NavigationTreeItem>
    </NavigationTreeSection>
    <NavigationTreeSection>
      <NavigationTreeHeader>Components</NavigationTreeHeader>
      <NavigationTreeItem href="#button" textValue="Button">
        <NavigationTreeItemContent>
          <NavigationTreeItemLink>Button</NavigationTreeItemLink>
        </NavigationTreeItemContent>
      </NavigationTreeItem>
      <NavigationTreeItem href="#card" textValue="Card">
        <NavigationTreeItemContent>
          <NavigationTreeItemLink>Card</NavigationTreeItemLink>
        </NavigationTreeItemContent>
      </NavigationTreeItem>
    </NavigationTreeSection>
  </NavigationTree>
</nav>
```

## Examples

### Count

```tsx
import { NavigationTree, NavigationTreeItem, NavigationTreeItemContent, NavigationTreeItemLink } from "@ui-kit.ai/components";

<NavigationTree aria-label="Repository" selectedRoute="#issues">
  <NavigationTreeItem href="#code" textValue="Code">
    <NavigationTreeItemContent>
      <NavigationTreeItemLink>Code</NavigationTreeItemLink>
    </NavigationTreeItemContent>
  </NavigationTreeItem>
  <NavigationTreeItem href="#issues" textValue="Issues">
    <NavigationTreeItemContent>
      <NavigationTreeItemLink>Issues</NavigationTreeItemLink>
      <span className="px-1.5 text-xs">12</span>
    </NavigationTreeItemContent>
  </NavigationTreeItem>
  <NavigationTreeItem href="#pull-requests" textValue="Pull requests">
    <NavigationTreeItemContent>
      <NavigationTreeItemLink>Pull requests</NavigationTreeItemLink>
      <span className="px-1.5 text-xs">3</span>
    </NavigationTreeItemContent>
  </NavigationTreeItem>
</NavigationTree>
```

### Icons

```tsx
import { IconBook, IconComponents, IconPalette } from "@tabler/icons-react";
import { NavigationTree, NavigationTreeItem, NavigationTreeItemContent, NavigationTreeItemLink } from "@ui-kit.ai/components";

<NavigationTree aria-label="Pages" selectedRoute="#docs">
  <NavigationTreeItem href="#docs" textValue="Docs">
    <NavigationTreeItemContent>
      <IconBook />
      <NavigationTreeItemLink>Docs</NavigationTreeItemLink>
    </NavigationTreeItemContent>
  </NavigationTreeItem>
  <NavigationTreeItem href="#components" textValue="Components">
    <NavigationTreeItemContent>
      <IconComponents />
      <NavigationTreeItemLink>Components</NavigationTreeItemLink>
    </NavigationTreeItemContent>
  </NavigationTreeItem>
  <NavigationTreeItem href="#theme" textValue="Theme">
    <NavigationTreeItemContent>
      <IconPalette />
      <NavigationTreeItemLink>Theme</NavigationTreeItemLink>
    </NavigationTreeItemContent>
  </NavigationTreeItem>
</NavigationTree>
```

### Nested

An item with no `href` folds when it's pressed. One with an `href` folds with its chevron.

```tsx
import { IconBook, IconComponents, IconForms, IconPalette } from "@tabler/icons-react";
import { NavigationTree, NavigationTreeItem, NavigationTreeItemContent, NavigationTreeItemLink } from "@ui-kit.ai/components";

<NavigationTree
  aria-label="Pages"
  defaultExpandedKeys={["components", "fields"]}
  selectedRoute="#text-field"
>
  <NavigationTreeItem href="#docs" textValue="Docs">
    <NavigationTreeItemContent>
      <IconBook />
      <NavigationTreeItemLink>Docs</NavigationTreeItemLink>
    </NavigationTreeItemContent>
  </NavigationTreeItem>
  <NavigationTreeItem href="#components" id="components" textValue="Components">
    <NavigationTreeItemContent>
      <IconComponents />
      <NavigationTreeItemLink>Components</NavigationTreeItemLink>
    </NavigationTreeItemContent>
    <NavigationTreeItem id="fields" textValue="Fields">
      <NavigationTreeItemContent>
        <IconForms />
        <NavigationTreeItemLink>Fields</NavigationTreeItemLink>
      </NavigationTreeItemContent>
      <NavigationTreeItem href="#select" textValue="Select">
        <NavigationTreeItemContent>
          <NavigationTreeItemLink>Select</NavigationTreeItemLink>
        </NavigationTreeItemContent>
      </NavigationTreeItem>
      <NavigationTreeItem href="#text-field" textValue="TextField">
        <NavigationTreeItemContent>
          <NavigationTreeItemLink>TextField</NavigationTreeItemLink>
        </NavigationTreeItemContent>
      </NavigationTreeItem>
    </NavigationTreeItem>
  </NavigationTreeItem>
  <NavigationTreeItem href="#theme" textValue="Theme">
    <NavigationTreeItemContent>
      <IconPalette />
      <NavigationTreeItemLink>Theme</NavigationTreeItemLink>
    </NavigationTreeItemContent>
  </NavigationTreeItem>
</NavigationTree>
```

## Props

### NavigationTree

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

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

### NavigationTreeSection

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

### NavigationTreeHeader

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `children` | `React.ReactNode` | The children of the component. |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", undefined>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `style` | `React.CSSProperties` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. |

### NavigationTreeItem

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `children` (required) | `React.ReactNode` | The content of the side nav item along with any nested children. Supports static nested side nav items or use of a Collection to dynamically render nested side nav items. |
| `textValue` (required) | `string` | A string representation of the tree item's contents, used for features like typeahead. |
| `aria-label` | `string` | An accessibility label for this tree item. |
| `className` | `ClassNameOrFunction<NavigationTreeItemRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `download` | `string \| boolean` | Causes the browser to download the linked URL. A string may be provided to suggest a file name. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#download). |
| `focusMode` | `"child" \| "row"` | Whether the row or its first focusable child element should be focused when the row is focused. Default: `"row"` |
| `hasChildItems` | `boolean` | Whether this item has children, even if not loaded yet. |
| `href` | `string` | A URL to link to. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#href). |
| `hrefLang` | `string` | Hints at the human language of the linked URL. See[MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#hreflang). |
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

### NavigationTreeItemContent

| Prop | Type | Description |
| --- | --- | --- |
| `children` (required) | `React.ReactNode` | The row's `NavigationTreeItemLink`, and any icon, count or button beside it. |

### NavigationTreeItemLink

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `aria-current` | `"date" \| "false" \| "location" \| "page" \| "step" \| "time" \| "true" \| boolean` | Indicates whether this element represents the current item within a container or set of related elements. |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `autoFocus` | `boolean` | Whether the element should receive focus on render. |
| `children` | `ChildrenOrFunction<LinkRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<LinkRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `download` | `string \| boolean` | Causes the browser to download the linked URL. A string may be provided to suggest a file name. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#download). |
| `href` | `string` | A URL to link to. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#href). |
| `hrefLang` | `string` | Hints at the human language of the linked URL. See[MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#hreflang). |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `isDisabled` | `boolean` | Whether the link is disabled. |
| `onBlur` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element loses focus. |
| `onClick` | `(e: React.MouseEvent<FocusableElement, MouseEvent>) => void` | **Not recommended – use `onPress` instead.** `onClick` is an alias for `onPress` provided for compatibility with other libraries. `onPress` provides additional event details for non-mouse interactions. |
| `onFocus` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element receives focus. |
| `onFocusChange` | `(isFocused: boolean) => void` | Handler that is called when the element's focus status changes. |
| `onHoverChange` | `(isHovering: boolean) => void` | Handler that is called when the hover state changes. |
| `onHoverEnd` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction ends. |
| `onHoverStart` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction starts. |
| `onKeyDown` | `(e: KeyboardEvent) => void` | Handler that is called when a key is pressed. |
| `onKeyUp` | `(e: KeyboardEvent) => void` | Handler that is called when a key is released. |
| `onPress` | `(e: PressEvent) => void` | Handler that is called when the press is released over the target. |
| `onPressChange` | `(isPressed: boolean) => void` | Handler that is called when the press state changes. |
| `onPressEnd` | `(e: PressEvent) => void` | Handler that is called when a press interaction ends, either over the target or when the pointer leaves the target. |
| `onPressStart` | `(e: PressEvent) => void` | Handler that is called when a press interaction starts. |
| `onPressUp` | `(e: PressEvent) => void` | Handler that is called when a press is released over the target, regardless of whether it started on the target or not. |
| `ping` | `string` | A space-separated list of URLs to ping when the link is followed. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#ping). |
| `referrerPolicy` | `React.HTMLAttributeReferrerPolicy` | How much of the referrer to send when following the link. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#referrerpolicy). |
| `rel` | `string` | The relationship between the linked resource and the current page. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/rel). |
| `render` | `(props: React.DetailedHTMLProps<LinkWithRequiredHref, HTMLAnchorElement> \| React.DetailedHTMLProps<React.HTMLAttributes<HTMLSpanElement>, HTMLSpanElement>, renderProps: LinkRenderProps) => React.ReactElement<unknown, string \| React.JSXElementConstructor<any>>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Note: You can check if `'href' in props` in order to tell whether to render an `<a>` element. Requirements: - You must render the expected element type (e.g. if `<a>` is expected, you cannot render a `<button>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `routerOptions` | `undefined` | Options for the configured client side router. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<LinkRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `target` | `React.HTMLAttributeAnchorTarget` | The target window for the link. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#target). |
