# TimeField

`TimeField` lets a user type a time one part at a time, or change each part with the arrow keys.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/time-field)
-   [React Aria](https://react-aria.adobe.com/TimeField)

```tsx
import { parseTime } from "@internationalized/date";
import { DateInput, Description, Label, TimeField } from "@ui-kit.ai/components";

<TimeField className="max-w-sm" defaultValue={parseTime("14:30")}>
  <Label>Daily reminder</Label>
  <DateInput />
  <Description>In the time zone of your computer.</Description>
</TimeField>
```

## Usage guidelines

To set a time, create it with [`@internationalized/date`](https://react-aria.adobe.com/internationalized/date/) in a Client Component. Its times are class instances, which React can't pass as props to a Client Component from a Server Component.

## Examples

### 24 hours

```tsx
import { parseTime } from "@internationalized/date";
import { DateInput, Label, TimeField } from "@ui-kit.ai/components";

<TimeField
  className="max-w-sm"
  defaultValue={parseTime("14:30")}
  hourCycle={24}
>
  <Label>Daily reminder</Label>
  <DateInput />
</TimeField>
```

### Disabled

```tsx
import { parseTime } from "@internationalized/date";
import { DateInput, Label, TimeField } from "@ui-kit.ai/components";

<TimeField className="max-w-sm" defaultValue={parseTime("14:30")} isDisabled>
  <Label>Daily reminder</Label>
  <DateInput />
</TimeField>
```

### Invalid

```tsx
import { parseTime } from "@internationalized/date";
import { DateInput, FieldError, Label, TimeField } from "@ui-kit.ai/components";

<TimeField className="max-w-sm" defaultValue={parseTime("14:30")} isInvalid>
  <Label>Daily reminder</Label>
  <DateInput />
  <FieldError>Choose a time before 9:00 AM.</FieldError>
</TimeField>
```

### Read only

```tsx
import { parseTime } from "@internationalized/date";
import { DateInput, Label, TimeField } from "@ui-kit.ai/components";

<TimeField className="max-w-sm" defaultValue={parseTime("14:30")} isReadOnly>
  <Label>Daily reminder</Label>
  <DateInput />
</TimeField>
```

### Seconds

```tsx
import { parseTime } from "@internationalized/date";
import { DateInput, Label, TimeField } from "@ui-kit.ai/components";

<TimeField
  className="max-w-sm"
  defaultValue={parseTime("14:30:15")}
  granularity="second"
>
  <Label>Daily reminder</Label>
  <DateInput />
</TimeField>
```

## Props

### TimeField

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `autoFocus` | `boolean` | Whether the element should receive focus on render. |
| `children` | `ChildrenOrFunction<DateFieldRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. Default: `<DateInput />` |
| `className` | `ClassNameOrFunction<DateFieldRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `defaultValue` | `T \| null` | The default value (uncontrolled). |
| `form` | `string` | The `<form>` element to associate the input with. The value of this attribute must be the id of a `<form>` in the same document. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#form). |
| `granularity` | `"hour" \| "minute" \| "second"` | Determines the smallest unit that is displayed in the time picker. Default: `"minute"` |
| `hideTimeZone` | `boolean` | Whether to hide the time zone abbreviation. |
| `hourCycle` | `12 \| 24` | Whether to display the time in 12 or 24 hour format. By default, this is determined by the user's locale. |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `isDisabled` | `boolean` | Whether the input is disabled. |
| `isInvalid` | `boolean` | Whether the input value is invalid. |
| `isReadOnly` | `boolean` | Whether the input can be selected but not changed by the user. |
| `isRequired` | `boolean` | Whether user input is required on the input before form submission. |
| `maxValue` | `TimeValue \| null` | The maximum allowed time that a user may select. |
| `minValue` | `TimeValue \| null` | The minimum allowed time that a user may select. |
| `name` | `string` | The name of the input element, used when submitting an HTML form. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#htmlattrdefname). |
| `onBlur` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element loses focus. |
| `onChange` | `(value: MappedTimeValue<T> \| null) => void` | Handler that is called when the value changes. |
| `onFocus` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element receives focus. |
| `onFocusChange` | `(isFocused: boolean) => void` | Handler that is called when the element's focus status changes. |
| `onKeyDown` | `(e: KeyboardEvent) => void` | Handler that is called when a key is pressed. |
| `onKeyUp` | `(e: KeyboardEvent) => void` | Handler that is called when a key is released. |
| `placeholderValue` | `T` | A placeholder time that influences the format of the placeholder shown when no value is selected. Defaults to 12:00 AM or 00:00 depending on the hour cycle. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", DateFieldRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `shouldForceLeadingZeros` | `boolean` | Whether to always show leading zeros in the hour field. By default, this is determined by the user's locale. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<DateFieldRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `validate` | `(value: MappedTimeValue<T>) => true \| ValidationError \| null \| undefined` | A function that returns an error message if a given value is invalid. Validation errors are displayed to the user when the form is submitted if `validationBehavior="native"`. For realtime validation, use the `isInvalid` prop instead. |
| `validationBehavior` | `"aria" \| "native"` | Whether to use native HTML form validation to prevent form submission when the value is missing or invalid, or mark the field as required or invalid via ARIA. Default: `"native"` |
| `value` | `T \| null` | The current value (controlled). |
