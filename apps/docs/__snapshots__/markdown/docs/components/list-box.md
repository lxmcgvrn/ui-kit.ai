# ListBox

`ListBox` shows a list of options that a user can select one or more of, by mouse or keyboard.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/list-box)
-   [React Aria](https://react-aria.adobe.com/ListBox)

```tsx
import { IconApple, IconBanana, IconCarrot, IconLeaf } from "@tabler/icons-react";
import { ListBox } from "@ui-kit.ai/components";

<ListBox
  aria-label="Food"
  items={[
    { icon: <IconApple />, id: "apple", textValue: "Apple" },
    { icon: <IconBanana />, id: "banana", textValue: "Banana" },
    { icon: <IconCarrot />, id: "carrot", textValue: "Carrot" },
    { icon: <IconLeaf />, id: "spinach", textValue: "Spinach" },
  ]}
  selectionMode="single"
/>
```

## Examples

### With disabled keys

```tsx
import { IconApple, IconBanana, IconCherry } from "@tabler/icons-react";
import { ListBox } from "@ui-kit.ai/components";

<ListBox
  aria-label="Fruit"
  disabledKeys={["banana"]}
  items={[
    { icon: <IconApple />, id: "apple", textValue: "Apple" },
    { icon: <IconBanana />, id: "banana", textValue: "Banana" },
    { icon: <IconCherry />, id: "cherry", textValue: "Cherry" },
  ]}
  selectionMode="single"
/>
```

### Sections

```tsx
import { IconApple, IconBanana, IconCarrot, IconLeaf } from "@tabler/icons-react";
import { ListBox } from "@ui-kit.ai/components";

<ListBox
  aria-label="Food"
  items={[
    {
      id: "fruits",
      items: [
        { icon: <IconBanana />, id: "banana", textValue: "Banana" },
        { icon: <IconApple />, id: "apple", textValue: "Apple" },
      ],
      textValue: "Fruits",
    },
    {
      id: "vegetables",
      items: [
        { icon: <IconCarrot />, id: "carrot", textValue: "Carrot" },
        { icon: <IconLeaf />, id: "spinach", textValue: "Spinach" },
      ],
      textValue: "Vegetables",
    },
  ]}
  selectionMode="single"
/>
```

### Selection

```tsx
import { IconApple, IconBanana, IconCarrot, IconLeaf } from "@tabler/icons-react";
import { ListBox } from "@ui-kit.ai/components";

<ListBox
  aria-label="Food"
  defaultSelectedKeys={["apple", "carrot"]}
  items={[
    { icon: <IconApple />, id: "apple", textValue: "Apple" },
    { icon: <IconBanana />, id: "banana", textValue: "Banana" },
    { icon: <IconCarrot />, id: "carrot", textValue: "Carrot" },
    { icon: <IconLeaf />, id: "spinach", textValue: "Spinach" },
  ]}
  selectionMode="multiple"
/>
```

### With descriptions

```tsx
import { IconApple, IconBanana, IconCarrot, IconLeaf } from "@tabler/icons-react";
import { ListBox } from "@ui-kit.ai/components";

const tile =
  "bg-tint-hi-contrast mr-1 flex size-8 items-center justify-center rounded-sm text-base";

<ListBox
  aria-label="Food"
  items={[
    {
      description: "Crisp and sweet",
      icon: (
        <div className={tile}>
          <IconApple />
        </div>
      ),
      id: "apple",
      textValue: "Apple",
    },
    {
      description: "Soft and creamy",
      icon: (
        <div className={tile}>
          <IconBanana />
        </div>
      ),
      id: "banana",
      textValue: "Banana",
    },
    {
      description: "Crunchy and earthy",
      icon: (
        <div className={tile}>
          <IconCarrot />
        </div>
      ),
      id: "carrot",
      textValue: "Carrot",
    },
    {
      description: "Leafy and mild",
      icon: (
        <div className={tile}>
          <IconLeaf />
        </div>
      ),
      id: "spinach",
      textValue: "Spinach",
    },
  ]}
  selectionMode="single"
/>
```

### Intent: Error

```tsx
import { IconCopy, IconPencil, IconTrash } from "@tabler/icons-react";
import { ListBox } from "@ui-kit.ai/components";

<ListBox
  aria-label="Actions"
  items={[
    { icon: <IconPencil />, id: "rename", textValue: "Rename" },
    { icon: <IconCopy />, id: "duplicate", textValue: "Duplicate" },
    {
      icon: <IconTrash />,
      id: "delete",
      intent: "error",
      textValue: "Delete",
    },
  ]}
/>
```

## Props

### ListBox

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `autoFocus` | `boolean \| FocusStrategy` | Whether to auto focus the listbox or an option. |
| `className` | `ClassNameOrFunction<ListBoxRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `defaultSelectedKeys` | `"all" \| Iterable<Key>` | The initial selected keys in the collection (uncontrolled). |
| `dependencies` | `readonly any[]` | Values that should invalidate the item cache when using dynamic collections. |
| `disabledKeys` | `Iterable<Key>` | The item keys that are disabled. These items cannot be selected, focused, or otherwise interacted with. |
| `disallowEmptySelection` | `boolean` | Whether the collection allows empty selection. |
| `dragAndDropHooks` | `DragAndDropHooks<NoInfer<T>>` | The drag and drop hooks returned by `useDragAndDrop` used to enable drag and drop behavior for the ListBox. |
| `escapeKeyBehavior` | `"clearSelection" \| "none"` | Whether pressing the escape key should clear selection in the listbox or not. Most experiences should not modify this option as it eliminates a keyboard user's ability to easily clear selection. Only use if the escape key is being handled externally or should not trigger selection clearing contextually. Default: `"clearSelection"` |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `items` | `Iterable<T>` | Item objects in the collection. |
| `onAction` | `(key: Key) => void` | Handler that is called when a user performs an action on an item. The exact user event depends on the collection's `selectionBehavior` prop and the interaction modality. |
| `onBlur` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element loses focus. |
| `onFocus` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element receives focus. |
| `onFocusChange` | `(isFocused: boolean) => void` | Handler that is called when the element's focus status changes. |
| `onSelectionChange` | `(keys: Selection) => void` | Handler that is called when the selection changes. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", ListBoxRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `renderEmptyState` | `(props: ListBoxRenderProps) => React.ReactNode` | Provides content to display when there are no items in the list. |
| `selectedKeys` | `"all" \| Iterable<Key>` | The currently selected keys in the collection (controlled). |
| `selectionBehavior` | `SelectionBehavior` | How multiple selection should behave in the collection. Default: `"toggle"` |
| `selectionMode` | `SelectionMode` | The type of selection that is allowed in the collection. |
| `shouldFocusOnHover` | `boolean` | Whether options should be focused when the user hovers over them. |
| `shouldFocusWrap` | `boolean` | Whether focus should wrap around when the end/start is reached. |
| `shouldSelectOnPressUp` | `boolean` | Whether selection should occur on press up instead of press down. |
| `showCheckmarkOnSelected` | `boolean` | Whether to show a checkmark next to the selected options. Default: `true` |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<ListBoxRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
