# TagGroup

`TagGroup` is a list of [`Tag`](https://ui-kit.ai/docs/components/tag)s that a user can select, or remove one by one, with a label and help.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/tag-group)
-   [React Aria](https://react-aria.adobe.com/TagGroup)

```tsx
import { Label, TagGroup, TagList, TagListItem } from "@ui-kit.ai/components";

<TagGroup
  className="max-w-sm"
  defaultSelectedKeys={["forms", "tables"]}
  selectionMode="multiple"
>
  <Label>Topics</Label>
  <TagList>
    <TagListItem id="buttons">Buttons</TagListItem>
    <TagListItem id="forms">Forms</TagListItem>
    <TagListItem id="tables">Tables</TagListItem>
    <TagListItem id="dialogs">Dialogs</TagListItem>
    <TagListItem id="menus">Menus</TagListItem>
    <TagListItem id="alerts">Alerts</TagListItem>
  </TagList>
</TagGroup>
```

## Examples

### Description

```tsx
import { Description, Label, TagGroup, TagList, TagListItem } from "@ui-kit.ai/components";

<TagGroup
  className="max-w-sm"
  defaultSelectedKeys={["forms"]}
  selectionMode="single"
>
  <Label>Topics</Label>
  <TagList>
    <TagListItem id="buttons">Buttons</TagListItem>
    <TagListItem id="forms">Forms</TagListItem>
    <TagListItem id="tables">Tables</TagListItem>
    <TagListItem id="dialogs">Dialogs</TagListItem>
    <TagListItem id="menus">Menus</TagListItem>
    <TagListItem id="alerts">Alerts</TagListItem>
  </TagList>
  <Description>Shows the examples about one topic</Description>
</TagGroup>
```

### Disabled

```tsx
import { Label, TagGroup, TagList, TagListItem } from "@ui-kit.ai/components";

<TagGroup
  className="max-w-sm"
  defaultSelectedKeys={["forms"]}
  disabledKeys={["menus", "alerts"]}
  selectionMode="multiple"
>
  <Label>Topics</Label>
  <TagList>
    <TagListItem id="buttons">Buttons</TagListItem>
    <TagListItem id="forms">Forms</TagListItem>
    <TagListItem id="tables">Tables</TagListItem>
    <TagListItem id="dialogs">Dialogs</TagListItem>
    <TagListItem id="menus">Menus</TagListItem>
    <TagListItem id="alerts">Alerts</TagListItem>
  </TagList>
</TagGroup>
```

### Removable

```tsx
import { Label, TagGroup, TagList, TagListItem } from "@ui-kit.ai/components";
import { type Key, useState } from "react";

export default function TagGroupOnRemove() {
  const [topics, setTopics] = useState([
    { id: "buttons", name: "Buttons" },
    { id: "forms", name: "Forms" },
    { id: "tables", name: "Tables" },
    { id: "dialogs", name: "Dialogs" },
  ]);

  const onRemove = (keys: Set<Key>) => {
    setTopics((topics) => topics.filter(({ id }) => !keys.has(id)));
  };

  return (
    <TagGroup className="max-w-sm" onRemove={onRemove}>
      <Label>Topics</Label>
      <TagList items={topics} renderEmptyState={() => "No topics"}>
        {(topic) => <TagListItem>{topic.name}</TagListItem>}
      </TagList>
    </TagGroup>
  );
}
```

## Props

### TagGroup

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `children` | `React.ReactNode` | The children of the component. |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |
| `defaultSelectedKeys` | `"all" \| Iterable<Key>` | The initial selected keys in the collection (uncontrolled). |
| `disabledKeys` | `Iterable<Key>` | The item keys that are disabled. These items cannot be selected, focused, or otherwise interacted with. |
| `disallowEmptySelection` | `boolean` | Whether the collection allows empty selection. |
| `escapeKeyBehavior` | `"clearSelection" \| "none"` | Whether pressing the escape key should clear selection in the TagGroup or not. Most experiences should not modify this option as it eliminates a keyboard user's ability to easily clear selection. Only use if the escape key is being handled externally or should not trigger selection clearing contextually. Default: `"clearSelection"` |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `onAction` | `(key: Key) => void` | Handler that is called when a user performs an action on an item. The exact user event depends on the collection's `selectionBehavior` prop and the interaction modality. |
| `onRemove` | `(keys: Set<Key>) => void` | Handler that is called when a user deletes a tag. |
| `onSelectionChange` | `(keys: Selection) => void` | Handler that is called when the selection changes. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", undefined>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `selectedKeys` | `"all" \| Iterable<Key>` | The currently selected keys in the collection (controlled). |
| `selectionBehavior` | `SelectionBehavior` | How multiple selection should behave in the collection. Default: `"toggle"` |
| `selectionMode` | `SelectionMode` | The type of selection that is allowed in the collection. |
| `shouldSelectOnPressUp` | `boolean` | Whether selection should occur on press up instead of press down. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `React.CSSProperties` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. |

### TagList

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `children` | `React.ReactNode \| ((item: T) => React.ReactNode)` | The contents of the collection. |
| `className` | `ClassNameOrFunction<TagListRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `dependencies` | `readonly any[]` | Values that should invalidate the item cache when using dynamic collections. |
| `items` | `Iterable<T>` | Item objects in the collection. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", TagListRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `renderEmptyState` | `(props: TagListRenderProps) => React.ReactNode` | Provides content to display when there are no items in the tag list. |
| `style` | `StyleOrFunction<TagListRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |

### TagListItem

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `children` | `ChildrenOrFunction<TagRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<TagRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `download` | `string \| boolean` | Causes the browser to download the linked URL. A string may be provided to suggest a file name. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#download). |
| `href` | `string` | A URL to link to. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#href). |
| `hrefLang` | `string` | Hints at the human language of the linked URL. See[MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#hreflang). |
| `id` | `Key` | A unique id for the tag. |
| `intent` | `Intent` | The [intent](https://ui-kit.ai/docs/getting-started/theme#intent-api) to express, which restyles the element in its semantic color. |
| `isDisabled` | `boolean` | Whether the tag is disabled. |
| `onAction` | `() => void` | Handler that is called when a user performs an action on the item. The exact user event depends on the collection's `selectionBehavior` prop and the interaction modality. |
| `onBlur` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element loses focus. |
| `onClick` | `(e: React.MouseEvent<FocusableElement, MouseEvent>) => void` | **Not recommended – use `onPress` instead.** `onClick` is an alias for `onPress` provided for compatibility with other libraries. `onPress` provides additional event details for non-mouse interactions. |
| `onFocus` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element receives focus. |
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
| `render` | `DOMRenderFunction<"div", TagRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `routerOptions` | `undefined` | Options for the configured client side router. |
| `style` | `StyleOrFunction<TagRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `target` | `React.HTMLAttributeAnchorTarget` | The target window for the link. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#target). |
| `textValue` | `string` | A string representation of the tags's contents, used for accessibility. Required if children is not a plain text string. |
