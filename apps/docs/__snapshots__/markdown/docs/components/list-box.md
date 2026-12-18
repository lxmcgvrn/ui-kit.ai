# ListBox

`ListBox` shows a list of options that a user can select one or more of, by mouse or keyboard.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/list-box)
-   [React Aria](https://react-aria.adobe.com/ListBox)

```tsx
import { ListBox } from "@ui-kit.ai/components";
import { AppleIcon, BananaIcon, CarrotIcon, LeafyGreenIcon } from "lucide-react";

<ListBox
  items={[
    { icon: <AppleIcon />, id: "apple", textValue: "Apple" },
    { icon: <BananaIcon />, id: "banana", textValue: "Banana" },
    { icon: <CarrotIcon />, id: "carrot", textValue: "Carrot" },
    { icon: <LeafyGreenIcon />, id: "spinach", textValue: "Spinach" },
  ]}
/>
```

## Examples

### With disabled keys

```tsx
import { ListBox } from "@ui-kit.ai/components";
import { AppleIcon, BananaIcon, CarrotIcon, LeafyGreenIcon } from "lucide-react";

<ListBox
  disabledKeys={["carrot", "spinach"]}
  items={[
    {
      id: "fruits",
      items: [
        { icon: <BananaIcon />, id: "banana", textValue: "Banana" },
        { icon: <AppleIcon />, id: "apple", textValue: "Apple" },
      ],
      textValue: "Fruits",
    },
    {
      id: "vegetables",
      items: [
        { icon: <CarrotIcon />, id: "carrot", textValue: "Carrot" },
        { icon: <LeafyGreenIcon />, id: "spinach", textValue: "Spinach" },
      ],
      textValue: "Vegetables",
    },
  ]}
/>
```

### Invalid

```tsx
import { ListBox } from "@ui-kit.ai/components";
import { AppleIcon, BananaIcon, CarrotIcon, LeafyGreenIcon } from "lucide-react";

<ListBox
  items={[
    {
      id: "fruits",
      items: [
        { icon: <BananaIcon />, id: "banana", textValue: "Banana" },
        { icon: <AppleIcon />, id: "apple", textValue: "Apple" },
      ],
      textValue: "Fruits",
    },
    {
      id: "vegetables",
      items: [
        { icon: <CarrotIcon />, id: "carrot", textValue: "Carrot" },
        { icon: <LeafyGreenIcon />, id: "spinach", textValue: "Spinach" },
      ],
      textValue: "Vegetables",
    },
  ]}
/>
```

### Borderless

```tsx
import { ListBox } from "@ui-kit.ai/components";
import { AppleIcon, BananaIcon, CarrotIcon, LeafyGreenIcon } from "lucide-react";

<ListBox
  items={[
    {
      id: "fruits",
      items: [
        { icon: <BananaIcon />, id: "banana", textValue: "Banana" },
        { icon: <AppleIcon />, id: "apple", textValue: "Apple" },
      ],
      textValue: "Fruits",
    },
    {
      id: "vegetables",
      items: [
        { icon: <CarrotIcon />, id: "carrot", textValue: "Carrot" },
        { icon: <LeafyGreenIcon />, id: "spinach", textValue: "Spinach" },
      ],
      textValue: "Vegetables",
    },
  ]}
/>
```

### Disabled

```tsx
import { ListBox } from "@ui-kit.ai/components";
import { AppleIcon, BananaIcon, CarrotIcon, LeafyGreenIcon } from "lucide-react";

<ListBox
  items={[
    {
      id: "fruits",
      items: [
        { icon: <BananaIcon />, id: "banana", textValue: "Banana" },
        { icon: <AppleIcon />, id: "apple", textValue: "Apple" },
      ],
      textValue: "Fruits",
    },
    {
      id: "vegetables",
      items: [
        { icon: <CarrotIcon />, id: "carrot", textValue: "Carrot" },
        { icon: <LeafyGreenIcon />, id: "spinach", textValue: "Spinach" },
      ],
      textValue: "Vegetables",
    },
  ]}
/>
```

### Sections

```tsx
import { ListBox } from "@ui-kit.ai/components";
import { AppleIcon, BananaIcon, CarrotIcon, LeafyGreenIcon } from "lucide-react";

<ListBox
  items={[
    {
      id: "fruits",
      items: [
        { icon: <BananaIcon />, id: "banana", textValue: "Banana" },
        { icon: <AppleIcon />, id: "apple", textValue: "Apple" },
      ],
      textValue: "Fruits",
    },
    {
      id: "vegetables",
      items: [
        { icon: <CarrotIcon />, id: "carrot", textValue: "Carrot" },
        { icon: <LeafyGreenIcon />, id: "spinach", textValue: "Spinach" },
      ],
      textValue: "Vegetables",
    },
  ]}
/>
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

`autoFocus`

```ts
boolean | FocusStrategy
```

Whether to auto focus the listbox or an option.

`className`

```ts
| string
| ((
    values: ListBoxRenderProps & {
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

`dependencies`

```ts
readonly any[]
```

Values that should invalidate the item cache when using dynamic collections.

`disabledKeys`

```ts
Iterable<Key>
```

The item keys that are disabled. These items cannot be selected, focused, or otherwise interacted with.

`disallowEmptySelection`

```ts
boolean
```

Whether the collection allows empty selection.

`dragAndDropHooks`

```ts
DragAndDropHooks
```

The drag and drop hooks returned by `useDragAndDrop` used to enable drag and drop behavior for the ListBox.

`escapeKeyBehavior`

```ts
"clearSelection" | "none"
```

Default: `"clearSelection"`

Whether pressing the escape key should clear selection in the listbox or not.

Most experiences should not modify this option as it eliminates a keyboard user's ability to easily clear selection. Only use if the escape key is being handled externally or should not trigger selection clearing contextually.

`id`

```ts
string
```

The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id).

`items`

```ts
Iterable<T>
```

Item objects in the collection.

`onAction`

```ts
(key: Key) => void
```

Handler that is called when a user performs an action on an item. The exact user event depends on the collection's `selectionBehavior` prop and the interaction modality.

`onBlur`

```ts
(e: React.FocusEvent<Element, Element>) => void
```

Handler that is called when the element loses focus.

`onFocus`

```ts
(e: React.FocusEvent<Element, Element>) => void
```

Handler that is called when the element receives focus.

`onFocusChange`

```ts
(isFocused: boolean) => void
```

Handler that is called when the element's focus status changes.

`onScroll`

```ts
(e: React.UIEvent<HTMLDivElement, UIEvent>) => void
```

Handler that is called when a user scrolls. See [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Element/scroll_event).

`onSelectionChange`

```ts
(keys: Selection) => void
```

Handler that is called when the selection changes.

`renderEmptyState`

```ts
(props: ListBoxRenderProps) => React.ReactNode
```

Provides content to display when there are no items in the list.

`selectedKeys`

```ts
Iterable<Key> | "all"
```

The currently selected keys in the collection (controlled).

`selectionBehavior`

```ts
SelectionBehavior
```

How multiple selection should behave in the collection.

`selectionMode`

```ts
SelectionMode
```

The type of selection that is allowed in the collection.

`shouldFocusOnHover`

```ts
boolean
```

Whether options should be focused when the user hovers over them.

`shouldFocusWrap`

```ts
boolean
```

Whether focus should wrap around when the end/start is reached.

`shouldSelectOnPressUp`

```ts
boolean
```

Whether selection should occur on press up instead of press down.

`showCheckmarkOnSelected`

```ts
boolean
```

Default: `true`

Whether to show a checkmark next to the selected options.

`slot`

```ts
string | null
```

A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent.

`style`

```ts
| React.CSSProperties
| ((
    values: ListBoxRenderProps & {
      defaultStyle: React.CSSProperties
    },
  ) => React.CSSProperties | undefined)
```

The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state.
