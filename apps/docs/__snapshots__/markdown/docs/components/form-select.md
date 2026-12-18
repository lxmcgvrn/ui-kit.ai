# FormSelect

`FormSelect` is a [`Select`](https://ui-kit.ai/docs/components/select) that gets its value and validation errors from its own [`Form`](https://ui-kit.ai/docs/components/form), by `name`.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/form-select)

```tsx
import { Description, Form, FormSelect, Label, SelectButton } from "@ui-kit.ai/components";
import { AppleIcon, BananaIcon, CarrotIcon, LeafyGreenIcon } from "lucide-react";

<Form onSubmit={() => {}}>
  <FormSelect
    items={[
      { icon: <AppleIcon />, id: "apple", textValue: "Apple" },
      { icon: <BananaIcon />, id: "banana", textValue: "Banana" },
      { icon: <CarrotIcon />, id: "carrot", textValue: "Carrot" },
      { icon: <LeafyGreenIcon />, id: "spinach", textValue: "Spinach" },
    ]}
    name="select"
  >
    <Label>This is a label for a field</Label>
    <SelectButton />
    <Description>This is a description for a field</Description>
  </FormSelect>
</Form>
```

## Examples

### Disabled keys

```tsx
import { Description, Form, FormSelect, Label, SelectButton } from "@ui-kit.ai/components";
import { AppleIcon, BananaIcon, CarrotIcon, LeafyGreenIcon } from "lucide-react";

<Form onSubmit={() => {}}>
  <FormSelect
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
    name="select"
  >
    <Label>This is a label for a field</Label>
    <SelectButton />
    <Description>This is a description for a field</Description>
  </FormSelect>
</Form>
```

### Borderless

```tsx
import { Description, Label, Select, SelectButton } from "@ui-kit.ai/components";
import { AppleIcon, BananaIcon, CarrotIcon, LeafyGreenIcon } from "lucide-react";

<Select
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
  name="select"
>
  <Label>This is a label for a field</Label>
  <SelectButton />
  <Description>This is a description for a field</Description>
</Select>
```

### Disabled

```tsx
import { Description, Form, FormSelect, Label, SelectButton } from "@ui-kit.ai/components";
import { AppleIcon, BananaIcon, CarrotIcon, LeafyGreenIcon } from "lucide-react";

<Form onSubmit={() => {}}>
  <FormSelect
    isDisabled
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
    name="select"
  >
    <Label>This is a label for a field</Label>
    <SelectButton />
    <Description>This is a description for a field</Description>
  </FormSelect>
</Form>
```

### Invalid

```tsx
import { Description, Form, FormSelect, Label, SelectButton } from "@ui-kit.ai/components";
import { AppleIcon, BananaIcon, CarrotIcon, LeafyGreenIcon } from "lucide-react";

<Form onSubmit={() => {}}>
  <FormSelect
    isInvalid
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
    name="select"
  >
    <Label>This is a label for a field</Label>
    <SelectButton />
    <Description>This is a description for a field</Description>
  </FormSelect>
</Form>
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

`autoComplete`

```ts
string
```

Describes the type of autocomplete functionality the input should provide if any. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#htmlattrdefautocomplete).

`autoFocus`

```ts
boolean
```

Whether the element should receive focus on render.

`children`

```ts
| React.ReactNode
| ((
    values: SelectRenderProps & {
      defaultChildren: React.ReactNode
    },
  ) => React.ReactNode)
```

The children of the component. A function may be provided to alter the children based on component state.

`className`

```ts
| string
| ((
    values: SelectRenderProps & {
      defaultClassName: string | undefined
    },
  ) => string)
```

The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state.

`defaultOpen`

```ts
boolean
```

Sets the default open state of the menu.

`defaultSelectedKey`

```ts
Key
```

The initial selected key in the collection (uncontrolled).

`disabledKeys`

```ts
Iterable<Key>
```

The item keys that are disabled. These items cannot be selected, focused, or otherwise interacted with.

`excludeFromTabOrder`

```ts
boolean
```

Whether to exclude the element from the sequential tab order. If true, the element will not be focusable via the keyboard by tabbing. This should be avoided except in rare scenarios where an alternative means of accessing the element or its functionality via the keyboard is available.

`id`

```ts
string
```

The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id).

`isDisabled`

```ts
boolean
```

Whether the input is disabled.

`isInvalid`

```ts
boolean
```

Whether the input value is invalid.

`isOpen`

```ts
boolean
```

Sets the open state of the menu.

`isRequired`

```ts
boolean
```

Whether user input is required on the input before form submission.

`items`

```ts
Iterable<T>
```

Item objects in the collection.

`name`

```ts
string
```

The name of the input, used when submitting an HTML form.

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

`onKeyDown`

```ts
(e: KeyboardEvent) => void
```

Handler that is called when a key is pressed.

`onKeyUp`

```ts
(e: KeyboardEvent) => void
```

Handler that is called when a key is released.

`onOpenChange`

```ts
(isOpen: boolean) => void
```

Method that is called when the open state of the menu changes.

`onSelectionChange`

```ts
(key: Key | null) => void
```

Handler that is called when the selection changes.

`placeholder`

```ts
string
```

Default: `'Select an item' (localized)`

Temporary text that occupies the select when it is empty.

`ref`

```ts
React.ForwardedRef<HTMLDivElement>
```

A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.

`selectedKey`

```ts
Key | null
```

The currently selected key in the collection (controlled).

`showCheckmarkOnSelected`

```ts
boolean
```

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
    values: SelectRenderProps & {
      defaultStyle: React.CSSProperties
    },
  ) => React.CSSProperties | undefined)
```

The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state.

`validate`

```ts
(
  value: Key,
) => true | ValidationError | null | undefined
```

A function that returns an error message if a given value is invalid. Validation errors are displayed to the user when the form is submitted if `validationBehavior="native"`. For realtime validation, use the `isInvalid` prop instead.

`validationBehavior`

```ts
"native" | "aria"
```

Default: `"native"`

Whether to use native HTML form validation to prevent form submission when the value is missing or invalid, or mark the field as required or invalid via ARIA.
