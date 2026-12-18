# ComboBox

`ComboBox` lets a user filter a list of options by typing in its input, then select one of the matches.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/combo-box)
-   [React Aria](https://react-aria.adobe.com/ComboBox)

```tsx
import { ComboBox, ComboBoxButton, ComboBoxClearButton, ComboBoxFieldGroup, ComboBoxInput, Description, Label } from "@ui-kit.ai/components";
import { AppleIcon, BananaIcon, CarrotIcon, LeafyGreenIcon, SearchIcon } from "lucide-react";

<ComboBox
  items={[
    { icon: <AppleIcon />, id: "apple", textValue: "Apple" },
    { icon: <BananaIcon />, id: "banana", textValue: "Banana" },
    { icon: <CarrotIcon />, id: "carrot", textValue: "Carrot" },
    { icon: <LeafyGreenIcon />, id: "spinach", textValue: "Spinach" },
  ]}
>
  <Label>This is a label for a field</Label>
  <ComboBoxFieldGroup>
    <ComboBoxInput
      icon={<SearchIcon />}
      isBorderless
      placeholder="Type to search..."
    />
    <ComboBoxClearButton />
    <ComboBoxButton />
  </ComboBoxFieldGroup>
  <Description>This is a description for a field</Description>
</ComboBox>
```

## Examples

### With disabled keys

```tsx
import { ComboBox, ComboBoxButton, ComboBoxClearButton, ComboBoxFieldGroup, ComboBoxInput, Description, Label } from "@ui-kit.ai/components";
import { AppleIcon, BananaIcon, CarrotIcon, LeafyGreenIcon, SearchIcon } from "lucide-react";

<ComboBox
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
>
  <Label>This is a label for a field</Label>
  <ComboBoxFieldGroup>
    <ComboBoxInput
      icon={<SearchIcon />}
      isBorderless
      placeholder="Type to search..."
    />
    <ComboBoxClearButton />
    <ComboBoxButton />
  </ComboBoxFieldGroup>
  <Description>This is a description for a field</Description>
</ComboBox>
```

### Borderless

```tsx
import { ComboBox, ComboBoxButton, ComboBoxClearButton, ComboBoxFieldGroup, ComboBoxInput, Description, Label } from "@ui-kit.ai/components";
import { AppleIcon, BananaIcon, CarrotIcon, LeafyGreenIcon, SearchIcon } from "lucide-react";

<ComboBox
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
>
  <Label>This is a label for a field</Label>
  <ComboBoxFieldGroup>
    <ComboBoxInput
      icon={<SearchIcon />}
      isBorderless
      placeholder="Type to search..."
    />
    <ComboBoxClearButton />
    <ComboBoxButton />
  </ComboBoxFieldGroup>
  <Description>This is a description for a field</Description>
</ComboBox>
```

### Disabled

```tsx
import { ComboBox, ComboBoxButton, ComboBoxClearButton, ComboBoxFieldGroup, ComboBoxInput, Description, Label } from "@ui-kit.ai/components";
import { AppleIcon, BananaIcon, CarrotIcon, LeafyGreenIcon, SearchIcon } from "lucide-react";

<ComboBox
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
>
  <Label>This is a label for a field</Label>
  <ComboBoxFieldGroup>
    <ComboBoxInput
      icon={<SearchIcon />}
      isBorderless
      placeholder="Type to search..."
    />
    <ComboBoxClearButton />
    <ComboBoxButton />
  </ComboBoxFieldGroup>
  <Description>This is a description for a field</Description>
</ComboBox>
```

### Invalid

```tsx
import { ComboBox, ComboBoxButton, ComboBoxClearButton, ComboBoxFieldGroup, ComboBoxInput, Description, Label } from "@ui-kit.ai/components";
import { AppleIcon, BananaIcon, CarrotIcon, LeafyGreenIcon, SearchIcon } from "lucide-react";

<ComboBox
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
>
  <Label>This is a label for a field</Label>
  <ComboBoxFieldGroup>
    <ComboBoxInput
      icon={<SearchIcon />}
      isBorderless
      placeholder="Type to search..."
    />
    <ComboBoxClearButton />
    <ComboBoxButton />
  </ComboBoxFieldGroup>
  <Description>This is a description for a field</Description>
</ComboBox>
```

### Sections

```tsx
import { ComboBox, ComboBoxButton, ComboBoxClearButton, ComboBoxFieldGroup, ComboBoxInput, Description, Label } from "@ui-kit.ai/components";
import { AppleIcon, BananaIcon, CarrotIcon, LeafyGreenIcon, SearchIcon } from "lucide-react";

<ComboBox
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
>
  <Label>This is a label for a field</Label>
  <ComboBoxFieldGroup>
    <ComboBoxInput
      icon={<SearchIcon />}
      isBorderless
      placeholder="Type to search..."
    />
    <ComboBoxClearButton />
    <ComboBoxButton />
  </ComboBoxFieldGroup>
  <Description>This is a description for a field</Description>
</ComboBox>
```

## Props

`allowsCustomValue`

```ts
boolean
```

Whether the ComboBox allows a non-item matching input value to be set.

`allowsEmptyCollection`

```ts
boolean
```

Whether the combo box allows the menu to be open when the collection is empty.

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
boolean
```

Whether the element should receive focus on render.

`children`

```ts
| React.ReactNode
| ((
    values: ComboBoxRenderProps & {
      defaultChildren: React.ReactNode
    },
  ) => React.ReactNode)
```

The children of the component. A function may be provided to alter the children based on component state.

`className`

```ts
| string
| ((
    values: ComboBoxRenderProps & {
      defaultClassName: string | undefined
    },
  ) => string)
```

The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state.

`defaultFilter`

```ts
(textValue: string, inputValue: string) => boolean
```

The filter function used to determine if a option should be included in the combo box list.

`defaultInputValue`

```ts
string
```

The default value of the ComboBox input (uncontrolled).

`defaultItems`

```ts
Iterable<T>
```

The list of ComboBox items (uncontrolled).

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

`formValue`

```ts
"text" | "key"
```

Default: `"key"`

Whether the text or key of the selected item is submitted as part of an HTML form. When `allowsCustomValue` is `true`, this option does not apply and the text is always submitted.

`id`

```ts
string
```

The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id).

`inputValue`

```ts
string
```

The value of the ComboBox input (controlled).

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

`isReadOnly`

```ts
boolean
```

Whether the input can be selected but not changed by the user.

`isRequired`

```ts
boolean
```

Whether user input is required on the input before form submission.

`items`

```ts
Iterable<T>
```

The list of ComboBox items (controlled).

`menuTrigger`

```ts
MenuTriggerAction
```

Default: `"input"`

The interaction required to display the ComboBox menu.

`name`

```ts
string
```

The name of the input element, used when submitting an HTML form. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#htmlattrdefname).

`onBlur`

```ts
(
  e: React.FocusEvent<HTMLInputElement, Element>,
) => void
```

Handler that is called when the element loses focus.

`onFocus`

```ts
(
  e: React.FocusEvent<HTMLInputElement, Element>,
) => void
```

Handler that is called when the element receives focus.

`onFocusChange`

```ts
(isFocused: boolean) => void
```

Handler that is called when the element's focus status changes.

`onInputChange`

```ts
(value: string) => void
```

Handler that is called when the ComboBox input value changes.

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
(
  isOpen: boolean,
  menuTrigger?: MenuTriggerAction | undefined,
) => void
```

Method that is called when the open state of the menu changes. Returns the new open state and the action that caused the opening of the menu.

`onSelectionChange`

```ts
(key: Key | null) => void
```

Handler that is called when the selection changes.

`ref`

```ts
React.ForwardedRef<HTMLDivElement>
```

A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.

`renderEmptyState`

```ts
(props: ListBoxRenderProps) => React.ReactNode
```

Provides content to display when there are no items in the list.

`selectedKey`

```ts
Key | null
```

The currently selected key in the collection (controlled).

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
    values: ComboBoxRenderProps & {
      defaultStyle: React.CSSProperties
    },
  ) => React.CSSProperties | undefined)
```

The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state.

`validate`

```ts
(
  value: ComboBoxValidationValue,
) => true | ValidationError | null | undefined
```

A function that returns an error message if a given value is invalid. Validation errors are displayed to the user when the form is submitted if `validationBehavior="native"`. For realtime validation, use the `isInvalid` prop instead.

`validationBehavior`

```ts
"native" | "aria"
```

Default: `"native"`

Whether to use native HTML form validation to prevent form submission when the value is missing or invalid, or mark the field as required or invalid via ARIA.
