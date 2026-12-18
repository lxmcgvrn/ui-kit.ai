# Menu

`Menu` shows a list of actions or options for a user to choose from, usually opened in a [`Popover`](https://ui-kit.ai/docs/components/popover).

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/menu)
-   [React Aria](https://react-aria.adobe.com/Menu)

```tsx
import { Button, Menu, MenuTrigger, Popover } from "@ui-kit.ai/components";
import { AppleIcon, BananaIcon, CarrotIcon, LeafyGreenIcon, MenuIcon } from "lucide-react";

<MenuTrigger defaultOpen>
  <Button className="px-2" isIcon variant="secondary">
    <MenuIcon />
  </Button>
  <Popover placement="right">
    <Menu
      items={[
        { icon: <AppleIcon />, id: "apple", textValue: "Apple" },
        { icon: <BananaIcon />, id: "banana", textValue: "Banana" },
        { icon: <CarrotIcon />, id: "carrot", textValue: "Carrot" },
        { icon: <LeafyGreenIcon />, id: "spinach", textValue: "Spinach" },
      ]}
    />
  </Popover>
</MenuTrigger>
```

## Examples

### Disabled keys

```tsx
import { Button, Menu, MenuTrigger, Popover } from "@ui-kit.ai/components";
import { AppleIcon, BananaIcon, CarrotIcon, LeafyGreenIcon, MenuIcon } from "lucide-react";

<MenuTrigger>
  <Button className="px-2" isIcon variant="secondary">
    <MenuIcon />
  </Button>
  <Popover>
    <Menu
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
  </Popover>
</MenuTrigger>
```

### Sections

```tsx
import { Button, Menu, MenuTrigger, Popover } from "@ui-kit.ai/components";
import { AppleIcon, BananaIcon, CarrotIcon, LeafyGreenIcon, MenuIcon } from "lucide-react";

<MenuTrigger>
  <Button className="px-2" isIcon variant="secondary">
    <MenuIcon />
  </Button>
  <Popover>
    <Menu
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
  </Popover>
</MenuTrigger>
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

Where the focus should be set.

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

`escapeKeyBehavior`

```ts
"clearSelection" | "none"
```

Default: `"clearSelection"`

Whether pressing the escape key should clear selection in the menu or not.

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

Handler that is called when an item is selected.

`onClose`

```ts
() => void
```

Handler that is called when the menu should close after selecting an item.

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
() => React.ReactNode
```

Provides content to display when there are no items in the list.

`selectedKeys`

```ts
Iterable<Key> | "all"
```

The currently selected keys in the collection (controlled).

`selectionMode`

```ts
SelectionMode
```

The type of selection that is allowed in the collection.

`shouldFocusWrap`

```ts
boolean
```

Whether keyboard navigation is circular.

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
    values: MenuRenderProps & {
      defaultStyle: React.CSSProperties
    },
  ) => React.CSSProperties | undefined)
```

The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state.
