# Checkbox

`Checkbox` lets a user turn a single option on or off, on its own or as one of a [`CheckboxGroup`](https://ui-kit.ai/docs/components/checkbox-group).

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/checkbox)
-   [React Aria](https://react-aria.adobe.com/Checkbox)

```tsx
import { Checkbox } from "@ui-kit.ai/components";

<Checkbox label="This is the label" textPosition="right" />
```

## Examples

### Invalid

```tsx
import { Checkbox } from "@ui-kit.ai/components";

<Checkbox isInvalid label="This is the label" />
```

### Left

```tsx
import { Checkbox } from "@ui-kit.ai/components";

<Checkbox label="This is the label" textPosition="left" />
```

### Right

```tsx
import { Checkbox } from "@ui-kit.ai/components";

<Checkbox label="This is the label" textPosition="right" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `aria-controls` | `string` |  | Identifies the element (or elements) whose contents or presence are controlled by the current element. |
| `aria-describedby` | `string` |  | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` |  | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-errormessage` | `string` |  | Identifies the element that provides an error message for the object. |
| `aria-label` | `string` |  | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` |  | Identifies the element (or elements) that labels the current element. |
| `autoFocus` | `boolean` |  | Whether the element should receive focus on render. |
| `className` | `string \| ((values: CheckboxRenderProps & { defaultClassName: string \| undefined }) => string)` |  | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `defaultSelected` | `boolean` |  | Whether the element should be selected (uncontrolled). |
| `description` | `string` |  | More detail, shown below the label. |
| `excludeFromTabOrder` | `boolean` |  | Whether to exclude the element from the sequential tab order. If true, the element will not be focusable via the keyboard by tabbing. This should be avoided except in rare scenarios where an alternative means of accessing the element or its functionality via the keyboard is available. |
| `id` | `string` |  | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `inputRef` | `RefObject<HTMLInputElement \| null>` |  | A ref for the HTML input element. |
| `isDisabled` | `boolean` |  | Whether the input is disabled. |
| `isIndeterminate` | `boolean` |  | Indeterminism is presentational only. The indeterminate visual representation remains regardless of user interaction. |
| `isInvalid` | `boolean` |  | Whether the input value is invalid. |
| `isReadOnly` | `boolean` |  | Whether the input can be selected but not changed by the user. |
| `isRequired` | `boolean` |  | Whether user input is required on the input before form submission. |
| `isSelected` | `boolean` |  | Whether the element should be selected (controlled). |
| `label` | `string` |  | The text shown next to the checkbox. |
| `name` | `string` |  | The name of the input element, used when submitting an HTML form. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#htmlattrdefname). |
| `onBlur` | `(e: React.FocusEvent<Element, Element>) => void` |  | Handler that is called when the element loses focus. |
| `onChange` | `(isSelected: boolean) => void` |  | Handler that is called when the element's selection state changes. |
| `onFocus` | `(e: React.FocusEvent<Element, Element>) => void` |  | Handler that is called when the element receives focus. |
| `onFocusChange` | `(isFocused: boolean) => void` |  | Handler that is called when the element's focus status changes. |
| `onHoverChange` | `(isHovering: boolean) => void` |  | Handler that is called when the hover state changes. |
| `onHoverEnd` | `(e: HoverEvent) => void` |  | Handler that is called when a hover interaction ends. |
| `onHoverStart` | `(e: HoverEvent) => void` |  | Handler that is called when a hover interaction starts. |
| `onKeyDown` | `(e: KeyboardEvent) => void` |  | Handler that is called when a key is pressed. |
| `onKeyUp` | `(e: KeyboardEvent) => void` |  | Handler that is called when a key is released. |
| `slot` | `string \| null` |  | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `React.CSSProperties \| ((values: CheckboxRenderProps & { defaultStyle: React.CSSProperties }) => React.CSSProperties \| undefined)` |  | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `textPosition` | `"left" \| "right"` | `"right"` | Which side of the checkbox the label is on. |
| `validate` | `(value: boolean) => true \| ValidationError \| null \| undefined` |  | A function that returns an error message if a given value is invalid. Validation errors are displayed to the user when the form is submitted if `validationBehavior="native"`. For realtime validation, use the `isInvalid` prop instead. |
| `validationBehavior` | `"native" \| "aria"` | `"native"` | Whether to use native HTML form validation to prevent form submission when the value is missing or invalid, or mark the field as required or invalid via ARIA. |
| `value` | `string` |  | The value of the input element, used when submitting an HTML form. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#htmlattrdefvalue). |
