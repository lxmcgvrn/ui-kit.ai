# Menu

`Menu` shows a list of actions or options for a user to choose from, usually opened in a [`Popover`](https://ui-kit.ai/docs/components/popover).

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/menu)
-   [React Aria](https://react-aria.adobe.com/Menu)

```tsx
import { IconApple, IconBanana, IconCarrot, IconLeaf, IconMenu2 } from "@tabler/icons-react";
import { Button, Menu, MenuTrigger, Popover } from "@ui-kit.ai/components";

<MenuTrigger defaultOpen>
  <Button isIcon variant="secondary">
    <IconMenu2 />
  </Button>
  <Popover placement="right">
    <Menu
      items={[
        { icon: <IconApple />, id: "apple", textValue: "Apple" },
        { icon: <IconBanana />, id: "banana", textValue: "Banana" },
        { icon: <IconCarrot />, id: "carrot", textValue: "Carrot" },
        { icon: <IconLeaf />, id: "spinach", textValue: "Spinach" },
      ]}
    />
  </Popover>
</MenuTrigger>
```

## Examples

### Disabled keys

```tsx
import { IconApple, IconBanana, IconCarrot, IconLeaf, IconMenu2 } from "@tabler/icons-react";
import { Button, Menu, MenuTrigger, Popover } from "@ui-kit.ai/components";

<MenuTrigger>
  <Button isIcon variant="secondary">
    <IconMenu2 />
  </Button>
  <Popover>
    <Menu
      disabledKeys={["carrot", "spinach"]}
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
    />
  </Popover>
</MenuTrigger>
```

### Sections

```tsx
import { IconApple, IconBanana, IconCarrot, IconLeaf, IconMenu2 } from "@tabler/icons-react";
import { Button, Menu, MenuTrigger, Popover } from "@ui-kit.ai/components";

<MenuTrigger>
  <Button isIcon variant="secondary">
    <IconMenu2 />
  </Button>
  <Popover>
    <Menu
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
    />
  </Popover>
</MenuTrigger>
```

### Intent: Error

```tsx
import { IconCopy, IconDots, IconPencil, IconTrash } from "@tabler/icons-react";
import { Button, Menu, MenuTrigger, Popover } from "@ui-kit.ai/components";

<MenuTrigger defaultOpen>
  <Button isIcon variant="secondary">
    <IconDots />
  </Button>
  <Popover placement="right">
    <Menu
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
  </Popover>
</MenuTrigger>
```

## Props

### Menu

| Prop | Type | Description |
| --- | --- | --- |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `autoFocus` | `boolean \| FocusStrategy` | Where the focus should be set. |
| `defaultSelectedKeys` | `"all" \| Iterable<Key>` | The initial selected keys in the collection (uncontrolled). |
| `dependencies` | `readonly any[]` | Values that should invalidate the item cache when using dynamic collections. |
| `disabledKeys` | `Iterable<Key>` | The item keys that are disabled. These items cannot be selected, focused, or otherwise interacted with. |
| `disallowEmptySelection` | `boolean` | Whether the collection allows empty selection. |
| `escapeKeyBehavior` | `"clearSelection" \| "none"` | Whether pressing the escape key should clear selection in the menu or not. Most experiences should not modify this option as it eliminates a keyboard user's ability to easily clear selection. Only use if the escape key is being handled externally or should not trigger selection clearing contextually. Default: `"clearSelection"` |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `items` | `Iterable<T>` | Item objects in the collection. |
| `onAction` | `(key: Key, value: T) => void` | Handler that is called when an item is selected. |
| `onClose` | `() => void` | Handler that is called when the menu should close after selecting an item. |
| `onSelectionChange` | `(keys: Selection) => void` | Handler that is called when the selection changes. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", MenuRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `renderEmptyState` | `() => React.ReactNode` | Provides content to display when there are no items in the menu. |
| `selectedKeys` | `"all" \| Iterable<Key>` | The currently selected keys in the collection (controlled). |
| `selectionMode` | `SelectionMode` | The type of selection that is allowed in the collection. |
| `shouldCloseOnSelect` | `boolean` | Whether the menu should close when the menu item is selected. |
| `shouldFocusWrap` | `boolean` | Whether keyboard navigation is circular. |
| `showCheckmarkOnSelected` | `boolean` | Whether to show a checkmark next to the selected options. Default: `true` |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<MenuRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |

Also takes the standard props of its element.

### MenuDecorativeSection

| Prop | Type | Description |
| --- | --- | --- |
| `children` (required) | `React.ReactNode` | The section's content. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |

### MenuTrigger

| Prop | Type | Description |
| --- | --- | --- |
| `children` (required) | `React.ReactNode` | The element that opens the menu, and the menu. |
| `defaultOpen` | `boolean` | Whether the overlay is open by default (uncontrolled). |
| `isOpen` | `boolean` | Whether the overlay is open by default (controlled). |
| `onOpenChange` | `(isOpen: boolean) => void` | Handler that is called when the overlay's open state changes. |
| `trigger` | `MenuTriggerType` | How the menu is triggered. Default: `"press"` |
