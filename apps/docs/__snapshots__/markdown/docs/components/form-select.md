# FormSelect

`FormSelect` is a [`Select`](https://ui-kit.ai/docs/components/select) that gets its value and validation errors from its own [`Form`](https://ui-kit.ai/docs/components/form), by `name`.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/form-select)

```tsx
import { Description, Form, FormSelect, Label, SelectButton } from "@ui-kit.ai/components";
import { LucideApple, LucideBanana, LucideCarrot, LucideLeafyGreen } from "lucide-react";

<Form onSubmit={() => {}}>
  <FormSelect
    items={[
      { icon: <LucideApple />, id: "apple", textValue: "Apple" },
      { icon: <LucideBanana />, id: "banana", textValue: "Banana" },
      { icon: <LucideCarrot />, id: "carrot", textValue: "Carrot" },
      { icon: <LucideLeafyGreen />, id: "spinach", textValue: "Spinach" },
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
import { LucideApple, LucideBanana, LucideCarrot, LucideLeafyGreen } from "lucide-react";

<Form onSubmit={() => {}}>
  <FormSelect
    disabledKeys={["carrot", "spinach"]}
    items={[
      {
        id: "fruits",
        items: [
          { icon: <LucideBanana />, id: "banana", textValue: "Banana" },
          { icon: <LucideApple />, id: "apple", textValue: "Apple" },
        ],
        textValue: "Fruits",
      },
      {
        id: "vegetables",
        items: [
          { icon: <LucideCarrot />, id: "carrot", textValue: "Carrot" },
          { icon: <LucideLeafyGreen />, id: "spinach", textValue: "Spinach" },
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
import { LucideApple, LucideBanana, LucideCarrot, LucideLeafyGreen } from "lucide-react";

<Select
  items={[
    {
      id: "fruits",
      items: [
        { icon: <LucideBanana />, id: "banana", textValue: "Banana" },
        { icon: <LucideApple />, id: "apple", textValue: "Apple" },
      ],
      textValue: "Fruits",
    },
    {
      id: "vegetables",
      items: [
        { icon: <LucideCarrot />, id: "carrot", textValue: "Carrot" },
        { icon: <LucideLeafyGreen />, id: "spinach", textValue: "Spinach" },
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
import { LucideApple, LucideBanana, LucideCarrot, LucideLeafyGreen } from "lucide-react";

<Form onSubmit={() => {}}>
  <FormSelect
    isDisabled
    items={[
      {
        id: "fruits",
        items: [
          { icon: <LucideBanana />, id: "banana", textValue: "Banana" },
          { icon: <LucideApple />, id: "apple", textValue: "Apple" },
        ],
        textValue: "Fruits",
      },
      {
        id: "vegetables",
        items: [
          { icon: <LucideCarrot />, id: "carrot", textValue: "Carrot" },
          { icon: <LucideLeafyGreen />, id: "spinach", textValue: "Spinach" },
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
import { LucideApple, LucideBanana, LucideCarrot, LucideLeafyGreen } from "lucide-react";

<Form onSubmit={() => {}}>
  <FormSelect
    isInvalid
    items={[
      {
        id: "fruits",
        items: [
          { icon: <LucideBanana />, id: "banana", textValue: "Banana" },
          { icon: <LucideApple />, id: "apple", textValue: "Apple" },
        ],
        textValue: "Fruits",
      },
      {
        id: "vegetables",
        items: [
          { icon: <LucideCarrot />, id: "carrot", textValue: "Carrot" },
          { icon: <LucideLeafyGreen />, id: "spinach", textValue: "Spinach" },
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

| Prop | Type | Description |
| --- | --- | --- |
| `allowsEmptyCollection` | `boolean` | Whether the select should be allowed to be open when the collection is empty. |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `autoComplete` | `string` | Describes the type of autocomplete functionality the input should provide if any. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#htmlattrdefautocomplete). |
| `autoFocus` | `boolean` | Whether the element should receive focus on render. |
| `children` | `ChildrenOrFunction<SelectRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<SelectRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. Default: `"react-aria-Select"` |
| `defaultOpen` | `boolean` | Sets the default open state of the menu. |
| `defaultValue` | `Key \| null` | The default value (uncontrolled). |
| `disabledKeys` | `Iterable<Key>` | The item keys that are disabled. These items cannot be selected, focused, or otherwise interacted with. |
| `form` | `string` | The `<form>` element to associate the input with. The value of this attribute must be the id of a `<form>` in the same document. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#form). |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `isDisabled` | `boolean` | Whether the input is disabled. |
| `isInvalid` | `boolean` | Whether the input value is invalid. |
| `isOpen` | `boolean` | Sets the open state of the menu. |
| `isRequired` | `boolean` | Whether user input is required on the input before form submission. |
| `items` | `Iterable<T>` | Item objects in the collection. |
| `name` | `string` | The name of the input, used when submitting an HTML form. |
| `onBlur` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element loses focus. |
| `onChange` | `(value: Key \| null) => void` | Handler that is called when the value changes. |
| `onFocus` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element receives focus. |
| `onFocusChange` | `(isFocused: boolean) => void` | Handler that is called when the element's focus status changes. |
| `onKeyDown` | `(e: KeyboardEvent) => void` | Handler that is called when a key is pressed. |
| `onKeyUp` | `(e: KeyboardEvent) => void` | Handler that is called when a key is released. |
| `onOpenChange` | `(isOpen: boolean) => void` | Method that is called when the open state of the menu changes. |
| `placeholder` | `string` | Temporary text that occupies the select when it is empty. Default: `'Select an item' (localized)` |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", SelectRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `selectionMode` | `"single"` | Whether single or multiple selection is enabled. Default: `"single"` |
| `shouldCloseOnSelect` | `boolean` | Whether the Select should close when an item is selected. Defaults to true if selectionMode is single, false otherwise. |
| `showCheckmarkOnSelected` | `boolean` | Whether to show a checkmark next to the selected options. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<SelectRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `validate` | `(value: Key) => true \| ValidationError \| null \| undefined` | A function that returns an error message if a given value is invalid. Validation errors are displayed to the user when the form is submitted if `validationBehavior="native"`. For realtime validation, use the `isInvalid` prop instead. |
| `validationBehavior` | `"native" \| "aria"` | Whether to use native HTML form validation to prevent form submission when the value is missing or invalid, or mark the field as required or invalid via ARIA. Default: `"native"` |
| `value` | `Key \| null` | The current value (controlled). |

Also takes the [attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes) and events that every element does.
