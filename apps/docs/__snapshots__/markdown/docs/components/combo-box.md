# ComboBox

`ComboBox` lets a user filter a list of options by typing in its input, then select one of the matches.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/combo-box)
-   [React Aria](https://react-aria.adobe.com/ComboBox)

```tsx
import { ComboBox, ComboBoxButton, ComboBoxClearButton, ComboBoxFieldGroup, ComboBoxInput, Description, Label } from "@ui-kit.ai/components";
import { LucideApple, LucideBanana, LucideCarrot, LucideLeafyGreen, LucideSearch } from "lucide-react";

<ComboBox
  items={[
    { icon: <LucideApple />, id: "apple", textValue: "Apple" },
    { icon: <LucideBanana />, id: "banana", textValue: "Banana" },
    { icon: <LucideCarrot />, id: "carrot", textValue: "Carrot" },
    { icon: <LucideLeafyGreen />, id: "spinach", textValue: "Spinach" },
  ]}
>
  <Label>This is a label for a field</Label>
  <ComboBoxFieldGroup>
    <ComboBoxInput
      icon={<LucideSearch />}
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
import { LucideApple, LucideBanana, LucideCarrot, LucideLeafyGreen, LucideSearch } from "lucide-react";

<ComboBox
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
>
  <Label>This is a label for a field</Label>
  <ComboBoxFieldGroup>
    <ComboBoxInput
      icon={<LucideSearch />}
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
import { LucideApple, LucideBanana, LucideCarrot, LucideLeafyGreen, LucideSearch } from "lucide-react";

<ComboBox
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
>
  <Label>This is a label for a field</Label>
  <ComboBoxFieldGroup>
    <ComboBoxInput
      icon={<LucideSearch />}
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
import { LucideApple, LucideBanana, LucideCarrot, LucideLeafyGreen, LucideSearch } from "lucide-react";

<ComboBox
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
>
  <Label>This is a label for a field</Label>
  <ComboBoxFieldGroup>
    <ComboBoxInput
      icon={<LucideSearch />}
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
import { LucideApple, LucideBanana, LucideCarrot, LucideLeafyGreen, LucideSearch } from "lucide-react";

<ComboBox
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
>
  <Label>This is a label for a field</Label>
  <ComboBoxFieldGroup>
    <ComboBoxInput
      icon={<LucideSearch />}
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
import { LucideApple, LucideBanana, LucideCarrot, LucideLeafyGreen, LucideSearch } from "lucide-react";

<ComboBox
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
>
  <Label>This is a label for a field</Label>
  <ComboBoxFieldGroup>
    <ComboBoxInput
      icon={<LucideSearch />}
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

| Prop | Type | Description |
| --- | --- | --- |
| `allowsCustomValue` | `boolean` | Whether the ComboBox allows a non-item matching input value to be set. |
| `allowsEmptyCollection` | `boolean` | Whether the combo box allows the menu to be open when the collection is empty. |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `autoFocus` | `boolean` | Whether the element should receive focus on render. |
| `children` | `ChildrenOrFunction<ComboBoxRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<ComboBoxRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. Default: `"react-aria-ComboBox"` |
| `defaultFilter` | `(textValue: string, inputValue: string) => boolean` | The filter function used to determine if an option should be included in the combo box list. By default, a language-sensitive "contains" filter from `useFilter` is used. |
| `defaultInputValue` | `string` | The default value of the ComboBox input (uncontrolled). |
| `defaultItems` | `Iterable<T>` | The list of ComboBox items (uncontrolled). |
| `defaultValue` | `Key \| null` | The default value (uncontrolled). |
| `disabledKeys` | `Iterable<Key>` | The item keys that are disabled. These items cannot be selected, focused, or otherwise interacted with. |
| `form` | `string` | The `<form>` element to associate the input with. The value of this attribute must be the id of a `<form>` in the same document. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#form). |
| `formValue` | `"text" \| "key"` | Whether the text or key of the selected item is submitted as part of an HTML form. When `allowsCustomValue` is `true`, this option does not apply and the text is always submitted. Default: `"key"` |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `inputValue` | `string` | The value of the ComboBox input (controlled). |
| `isDisabled` | `boolean` | Whether the input is disabled. |
| `isInvalid` | `boolean` | Whether the input value is invalid. |
| `isReadOnly` | `boolean` | Whether the input can be selected but not changed by the user. |
| `isRequired` | `boolean` | Whether user input is required on the input before form submission. |
| `items` | `Iterable<T>` | The list of ComboBox items (controlled). |
| `menuTrigger` | `MenuTriggerAction` | The interaction required to display the ComboBox menu. Default: `"input"` |
| `name` | `string` | The name of the input element, used when submitting an HTML form. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#htmlattrdefname). |
| `onBlur` | `(e: React.FocusEvent<HTMLInputElement, Element>) => void` | Handler that is called when the element loses focus. |
| `onChange` | `(value: Key \| null) => void` | Handler that is called when the value changes. |
| `onFocus` | `(e: React.FocusEvent<HTMLInputElement, Element>) => void` | Handler that is called when the element receives focus. |
| `onFocusChange` | `(isFocused: boolean) => void` | Handler that is called when the element's focus status changes. |
| `onInputChange` | `(value: string) => void` | Handler that is called when the ComboBox input value changes. |
| `onKeyDown` | `(e: KeyboardEvent) => void` | Handler that is called when a key is pressed. |
| `onKeyUp` | `(e: KeyboardEvent) => void` | Handler that is called when a key is released. |
| `onOpenChange` | `(isOpen: boolean, menuTrigger?: MenuTriggerAction \| undefined) => void` | Method that is called when the open state of the menu changes. Returns the new open state and the action that caused the opening of the menu. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", ComboBoxRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `renderEmptyState` | `(props: ListBoxRenderProps) => React.ReactNode` | Provides content to display when there are no items in the list. |
| `selectionMode` | `"single"` | Whether single or multiple selection is enabled. Default: `"single"` |
| `shouldFocusWrap` | `boolean` | Whether keyboard navigation is circular. |
| `showCheckmarkOnSelected` | `boolean` | Whether to show a checkmark next to the selected options. Default: `true` |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<ComboBoxRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `validate` | `(value: ComboBoxValidationValue<"single">) => true \| ValidationError \| null \| undefined` | A function that returns an error message if a given value is invalid. Validation errors are displayed to the user when the form is submitted if `validationBehavior="native"`. For realtime validation, use the `isInvalid` prop instead. |
| `validationBehavior` | `"native" \| "aria"` | Whether to use native HTML form validation to prevent form submission when the value is missing or invalid, or mark the field as required or invalid via ARIA. Default: `"native"` |
| `value` | `Key \| null` | The current value (controlled). |

Also takes the standard props of its element.
