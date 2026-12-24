# DateField

`DateField` lets a user type a date, or a date and time, one part at a time, with a label and help.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/date-field)
-   [React Aria](https://react-aria.adobe.com/DateField)

```tsx
import { parseDate } from "@internationalized/date";
import { DateField, DateInput, Description, Label } from "@ui-kit.ai/components";

<DateField defaultValue={parseDate("2026-06-09")}>
  <Label>Release date</Label>
  <DateInput />
  <Description>When the package is published to npm.</Description>
</DateField>
```

## Usage guidelines

To set a date, use [`@internationalized/date`](https://react-aria.adobe.com/internationalized/date/) in a Client Component, as a Server Component can't pass its dates to another component.

## Examples

### Borderless

```tsx
import { parseDate } from "@internationalized/date";
import { DateField, DateInput, Label } from "@ui-kit.ai/components";

<DateField defaultValue={parseDate("2026-06-09")}>
  <Label>Release date</Label>
  <DateInput isBorderless />
</DateField>
```

### Date and time

```tsx
import { parseDateTime } from "@internationalized/date";
import { DateField, DateInput, Description, Label } from "@ui-kit.ai/components";

<DateField defaultValue={parseDateTime("2026-06-09T14:30")}>
  <Label>Release date</Label>
  <DateInput />
  <Description>When the package is published to npm.</Description>
</DateField>
```

### Disabled

```tsx
import { parseDate } from "@internationalized/date";
import { DateField, DateInput, Description, Label } from "@ui-kit.ai/components";

<DateField defaultValue={parseDate("2026-06-09")} isDisabled>
  <Label>Release date</Label>
  <DateInput />
  <Description>When the package is published to npm.</Description>
</DateField>
```

### Invalid

```tsx
import { parseDate } from "@internationalized/date";
import { DateField, DateInput, FieldError, Label } from "@ui-kit.ai/components";

<DateField
  defaultValue={parseDate("2026-06-09")}
  isInvalid
  minValue={parseDate("2026-06-15")}
>
  <Label>Release date</Label>
  <DateInput />
  <FieldError>Choose a date from June 15, 2026.</FieldError>
</DateField>
```

### Read only

```tsx
import { parseDate } from "@internationalized/date";
import { DateField, DateInput, Description, Label } from "@ui-kit.ai/components";

<DateField defaultValue={parseDate("2026-06-09")} isReadOnly>
  <Label>Release date</Label>
  <DateInput />
  <Description>When the package is published to npm.</Description>
</DateField>
```

## Props

### DateField

| Prop | Type | Description |
| --- | --- | --- |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `autoComplete` | `string` | Describes the type of autocomplete functionality the input should provide if any. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#htmlattrdefautocomplete). |
| `autoFocus` | `boolean` | Whether the element should receive focus on render. |
| `children` | `ChildrenOrFunction<DateFieldRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. Default: `<DateInput />` |
| `className` | `ClassNameOrFunction<DateFieldRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `defaultValue` | `T \| null` | The default value (uncontrolled). |
| `form` | `string` | The `<form>` element to associate the input with. The value of this attribute must be the id of a `<form>` in the same document. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#form). |
| `granularity` | `Granularity` | Determines the smallest unit that is displayed in the date picker. By default, this is `"day"` for dates, and `"minute"` for times. |
| `hideTimeZone` | `boolean` | Whether to hide the time zone abbreviation. Default: `false` |
| `hourCycle` | `12 \| 24` | Whether to display the time in 12 or 24 hour format. By default, this is determined by the user's locale. |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `isDateUnavailable` | `(date: DateValue) => boolean` | Callback that is called for each date of the calendar. If it returns true, then the date is unavailable. |
| `isDisabled` | `boolean` | Whether the input is disabled. |
| `isInvalid` | `boolean` | Whether the input value is invalid. |
| `isReadOnly` | `boolean` | Whether the input can be selected but not changed by the user. |
| `isRequired` | `boolean` | Whether user input is required on the input before form submission. |
| `maxValue` | `DateValue \| null` | The maximum allowed date that a user may select. |
| `minValue` | `DateValue \| null` | The minimum allowed date that a user may select. |
| `name` | `string` | The name of the input element, used when submitting an HTML form. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#htmlattrdefname). |
| `onBlur` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element loses focus. |
| `onChange` | `(value: MappedDateValue<T> \| null) => void` | Handler that is called when the value changes. |
| `onFocus` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element receives focus. |
| `onFocusChange` | `(isFocused: boolean) => void` | Handler that is called when the element's focus status changes. |
| `onKeyDown` | `(e: KeyboardEvent) => void` | Handler that is called when a key is pressed. |
| `onKeyUp` | `(e: KeyboardEvent) => void` | Handler that is called when a key is released. |
| `placeholderValue` | `T \| null` | A placeholder date that influences the format of the placeholder shown when no value is selected. Defaults to today's date at midnight. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", DateFieldRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `shouldForceLeadingZeros` | `boolean` | Whether to always show leading zeros in the month, day, and hour fields. By default, this is determined by the user's locale. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<DateFieldRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `validate` | `(value: MappedDateValue<T>) => true \| ValidationError \| null \| undefined` | A function that returns an error message if a given value is invalid. Validation errors are displayed to the user when the form is submitted if `validationBehavior="native"`. For realtime validation, use the `isInvalid` prop instead. |
| `validationBehavior` | `"aria" \| "native"` | Whether to use native HTML form validation to prevent form submission when the value is missing or invalid, or mark the field as required or invalid via ARIA. Default: `"native"` |
| `value` | `T \| null` | The current value (controlled). |

Also takes the standard props of its element.

### DateInput

| Prop | Type | Description |
| --- | --- | --- |
| `className` | `ClassNameOrFunction<DateInputRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `isBorderless` | `boolean` | Whether to hide the field's border, such as when it sits inside another bordered element. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", DateInputRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<DateInputRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |

Also takes the standard props of its element.
