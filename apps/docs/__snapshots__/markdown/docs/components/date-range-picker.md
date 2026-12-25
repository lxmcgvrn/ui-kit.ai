# DateRangePicker

`DateRangePicker` lets a user type the start and end of a range, or pick it in a [`RangeCalendar`](https://ui-kit.ai/docs/components/range-calendar).

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/date-range-picker)
-   [React Aria](https://react-aria.adobe.com/DateRangePicker)

```tsx
import { parseDate } from "@internationalized/date";
import { DateInput, DateRangePicker, DateRangePickerButton, DateRangePickerSeparator, Description, FieldGroup, Label, Popover, PopoverDialog, RangeCalendar } from "@ui-kit.ai/components";

<DateRangePicker
  defaultValue={{
    end: parseDate("2026-06-18"),
    start: parseDate("2026-06-09"),
  }}
>
  <Label>Release dates</Label>
  <FieldGroup>
    <DateInput slot="start" />
    <DateRangePickerSeparator />
    <DateInput slot="end" />
    <DateRangePickerButton />
  </FieldGroup>
  <Description>Only show changes released between these dates.</Description>
  <Popover>
    <PopoverDialog>
      <RangeCalendar />
    </PopoverDialog>
  </Popover>
</DateRangePicker>
```

## Usage guidelines

To set a date, create it with [`@internationalized/date`](https://react-aria.adobe.com/internationalized/date/) in a Client Component. Its dates are class instances, which React can't pass to a Client Component from a Server Component.

## Examples

### Disabled

```tsx
import { parseDate } from "@internationalized/date";
import { DateInput, DateRangePicker, DateRangePickerButton, DateRangePickerSeparator, Description, FieldGroup, Label, Popover, PopoverDialog, RangeCalendar } from "@ui-kit.ai/components";

<DateRangePicker
  defaultValue={{
    end: parseDate("2026-06-18"),
    start: parseDate("2026-06-09"),
  }}
  isDisabled
>
  <Label>Release dates</Label>
  <FieldGroup>
    <DateInput slot="start" />
    <DateRangePickerSeparator />
    <DateInput slot="end" />
    <DateRangePickerButton />
  </FieldGroup>
  <Description>Only show changes released between these dates.</Description>
  <Popover>
    <PopoverDialog>
      <RangeCalendar />
    </PopoverDialog>
  </Popover>
</DateRangePicker>
```

### Inline calendar

Leave out the `Popover` where there's room for the calendar, such as in a `Dialog`. The calendar takes the focus as soon as it appears, unless you set the calendar's `autoFocus` to `false`.

```tsx
import { parseDate } from "@internationalized/date";
import { DateInput, DateRangePicker, DateRangePickerSeparator, FieldGroup, Label, RangeCalendar } from "@ui-kit.ai/components";

<DateRangePicker
  className="w-fit"
  defaultValue={{
    end: parseDate("2026-06-18"),
    start: parseDate("2026-06-09"),
  }}
>
  <Label>Release dates</Label>
  <FieldGroup className="mb-4">
    <DateInput slot="start" />
    <DateRangePickerSeparator />
    <DateInput slot="end" />
  </FieldGroup>
  <RangeCalendar autoFocus={false} className="mx-auto" />
</DateRangePicker>
```

### Invalid

```tsx
import { parseDate } from "@internationalized/date";
import { DateInput, DateRangePicker, DateRangePickerButton, DateRangePickerSeparator, FieldError, FieldGroup, Label, Popover, PopoverDialog, RangeCalendar } from "@ui-kit.ai/components";

<DateRangePicker
  defaultValue={{
    end: parseDate("2026-06-02"),
    start: parseDate("2026-06-09"),
  }}
  isInvalid
>
  <Label>Release dates</Label>
  <FieldGroup>
    <DateInput slot="start" />
    <DateRangePickerSeparator />
    <DateInput slot="end" />
    <DateRangePickerButton />
  </FieldGroup>
  <FieldError>Choose an end date after the start date.</FieldError>
  <Popover>
    <PopoverDialog>
      <RangeCalendar />
    </PopoverDialog>
  </Popover>
</DateRangePicker>
```

### Read only

```tsx
import { parseDate } from "@internationalized/date";
import { DateInput, DateRangePicker, DateRangePickerButton, DateRangePickerSeparator, Description, FieldGroup, Label, Popover, PopoverDialog, RangeCalendar } from "@ui-kit.ai/components";

<DateRangePicker
  defaultValue={{
    end: parseDate("2026-06-18"),
    start: parseDate("2026-06-09"),
  }}
  isReadOnly
>
  <Label>Release dates</Label>
  <FieldGroup>
    <DateInput slot="start" />
    <DateRangePickerSeparator />
    <DateInput slot="end" />
    <DateRangePickerButton />
  </FieldGroup>
  <Description>Only show changes released between these dates.</Description>
  <Popover>
    <PopoverDialog>
      <RangeCalendar />
    </PopoverDialog>
  </Popover>
</DateRangePicker>
```

## Props

### DateRangePicker

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `allowsNonContiguousRanges` | `boolean` | When combined with `isDateUnavailable`, determines whether non-contiguous ranges, i.e. ranges containing unavailable dates, may be selected. |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `autoFocus` | `boolean` | Whether the element should receive focus on render. |
| `children` | `ChildrenOrFunction<DateRangePickerRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<DateRangePickerRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `defaultOpen` | `boolean` | Whether the overlay is open by default (uncontrolled). |
| `defaultValue` | `RangeValue<T> \| null` | The default value (uncontrolled). |
| `endName` | `string` | The name of the end date input element, used when submitting an HTML form. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#htmlattrdefname). |
| `firstDayOfWeek` | `"fri" \| "mon" \| "sat" \| "sun" \| "thu" \| "tue" \| "wed"` | The day that starts the week. |
| `form` | `string` | The `<form>` element to associate the input with. The value of this attribute must be the id of a `<form>` in the same document. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#form). |
| `granularity` | `Granularity` | Determines the smallest unit that is displayed in the date picker. By default, this is `"day"` for dates, and `"minute"` for times. |
| `hideTimeZone` | `boolean` | Whether to hide the time zone abbreviation. Default: `false` |
| `hourCycle` | `12 \| 24` | Whether to display the time in 12 or 24 hour format. By default, this is determined by the user's locale. |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `isDateUnavailable` | `(date: DateValue, anchorDate: CalendarDate \| null) => boolean` | Callback that is called for each date of the calendar. If it returns true, then the date is unavailable. |
| `isDisabled` | `boolean` | Whether the input is disabled. |
| `isInvalid` | `boolean` | Whether the input value is invalid. |
| `isOpen` | `boolean` | Whether the overlay is open by default (controlled). |
| `isReadOnly` | `boolean` | Whether the input can be selected but not changed by the user. |
| `isRequired` | `boolean` | Whether user input is required on the input before form submission. |
| `maxValue` | `DateValue \| null` | The maximum allowed date that a user may select. |
| `minValue` | `DateValue \| null` | The minimum allowed date that a user may select. |
| `onBlur` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element loses focus. |
| `onChange` | `(value: RangeValue<MappedDateValue<T>> \| null) => void` | Handler that is called when the value changes. |
| `onFocus` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element receives focus. |
| `onFocusChange` | `(isFocused: boolean) => void` | Handler that is called when the element's focus status changes. |
| `onKeyDown` | `(e: KeyboardEvent) => void` | Handler that is called when a key is pressed. |
| `onKeyUp` | `(e: KeyboardEvent) => void` | Handler that is called when a key is released. |
| `onOpenChange` | `(isOpen: boolean) => void` | Handler that is called when the overlay's open state changes. |
| `pageBehavior` | `PageBehavior` | Controls the behavior of paging. Pagination either works by advancing the visible page by visibleDuration (default) or one unit of visibleDuration. Default: `visible` |
| `placeholderValue` | `T \| null` | A placeholder date that influences the format of the placeholder shown when no value is selected. Defaults to today's date at midnight. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", DateRangePickerRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `shouldCloseOnSelect` | `boolean \| (() => boolean)` | Determines whether the date picker popover should close automatically when a date is selected. Default: `true` |
| `shouldForceLeadingZeros` | `boolean` | Whether to always show leading zeros in the month, day, and hour fields. By default, this is determined by the user's locale. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `startName` | `string` | The name of the start date input element, used when submitting an HTML form. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#htmlattrdefname). |
| `style` | `StyleOrFunction<DateRangePickerRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `validate` | `(value: RangeValue<MappedDateValue<T>>) => true \| ValidationError \| null \| undefined` | A function that returns an error message if a given value is invalid. Validation errors are displayed to the user when the form is submitted if `validationBehavior="native"`. For realtime validation, use the `isInvalid` prop instead. |
| `validationBehavior` | `"aria" \| "native"` | Whether to use native HTML form validation to prevent form submission when the value is missing or invalid, or mark the field as required or invalid via ARIA. Default: `"native"` |
| `value` | `RangeValue<T> \| null` | The current value (controlled). |

### DateRangePickerButton

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `aria-controls` | `string` | Identifies the element (or elements) whose contents or presence are controlled by the current element. |
| `aria-current` | `"date" \| "false" \| "location" \| "page" \| "step" \| "time" \| "true" \| boolean` | Indicates whether this element represents the current item within a container or set of related elements. |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-disabled` | `"false" \| "true" \| boolean` | Indicates whether the element is disabled to users of assistive technology. |
| `aria-expanded` | `"false" \| "true" \| boolean` | Indicates whether the element, or another grouping element it controls, is currently expanded or collapsed. |
| `aria-haspopup` | `"dialog" \| "false" \| "grid" \| "listbox" \| "menu" \| "tree" \| "true" \| boolean` | Indicates the availability and type of interactive popup element, such as menu or dialog, that can be triggered by an element. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `aria-pressed` | `"false" \| "mixed" \| "true" \| boolean` | Indicates the current "pressed" state of toggle buttons. |
| `autoFocus` | `boolean` | Whether the element should receive focus on render. |
| `children` | `ChildrenOrFunction<ButtonRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. Default: `<IconCalendar aria-hidden />` |
| `className` | `ClassNameOrFunction<ButtonRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `form` | `string` | The `<form>` element to associate the button with. The value of this attribute must be the id of a `<form>` in the same document. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button#form). |
| `formAction` | `string \| ((formData: FormData) => void \| Promise<void>)` | The URL that processes the information submitted by the button. Overrides the action attribute of the button's form owner. |
| `formEncType` | `string` | Indicates how to encode the form data that is submitted. |
| `formMethod` | `string` | Indicates the HTTP method used to submit the form. |
| `formNoValidate` | `boolean` | Indicates that the form is not to be validated when it is submitted. |
| `formTarget` | `string` | Overrides the target attribute of the button's form owner. |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `intent` | `Intent` | The [intent](https://ui-kit.ai/docs/getting-started/theme#intent-api) to express, which restyles the element in its semantic color. |
| `isDisabled` | `boolean` | Whether the button is disabled. |
| `isPending` | `boolean` | Whether the button is in a pending state. This disables press and hover events while retaining focusability, and announces the pending state to screen readers. |
| `name` | `string` | Submitted as a pair with the button's value as part of the form data. |
| `onBlur` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element loses focus. |
| `onClick` | `(e: React.MouseEvent<FocusableElement, MouseEvent>) => void` | **Not recommended – use `onPress` instead.** `onClick` is an alias for `onPress` provided for compatibility with other libraries. `onPress` provides additional event details for non-mouse interactions. |
| `onFocus` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element receives focus. |
| `onFocusChange` | `(isFocused: boolean) => void` | Handler that is called when the element's focus status changes. |
| `onHoverChange` | `(isHovering: boolean) => void` | Handler that is called when the hover state changes. |
| `onHoverEnd` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction ends. |
| `onHoverStart` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction starts. |
| `onKeyDown` | `(e: KeyboardEvent) => void` | Handler that is called when a key is pressed. |
| `onKeyUp` | `(e: KeyboardEvent) => void` | Handler that is called when a key is released. |
| `onPress` | `(e: PressEvent) => void` | Handler that is called when the press is released over the target. |
| `onPressChange` | `(isPressed: boolean) => void` | Handler that is called when the press state changes. |
| `onPressEnd` | `(e: PressEvent) => void` | Handler that is called when a press interaction ends, either over the target or when the pointer leaves the target. |
| `onPressStart` | `(e: PressEvent) => void` | Handler that is called when a press interaction starts. |
| `onPressUp` | `(e: PressEvent) => void` | Handler that is called when a press is released over the target, regardless of whether it started on the target or not. |
| `preventFocusOnPress` | `boolean` | Whether to prevent focus from moving to the button when pressing it. Caution, this can make the button inaccessible and should only be used when alternative keyboard interaction is provided, such as ComboBox's MenuTrigger or a NumberField's increment/decrement control. |
| `ref` | `React.ForwardedRef<HTMLButtonElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"button", ButtonRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `slotLeft` | `React.JSX.Element` | A decorative element, such as an icon, before the content, with less padding on that side. |
| `slotRight` | `React.JSX.Element` | A decorative element, such as an icon, after the content, with less padding on that side. |
| `style` | `StyleOrFunction<ButtonRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `type` | `"button" \| "reset" \| "submit"` | The behavior of the button when used in an HTML form. Default: `"button"` |
| `value` | `string` | The value associated with the button's name when it's submitted with the form data. |

### DateRangePickerSeparator

Takes any prop of [the `<span>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span), such as `role` or `onClick`, and these of its own:

| Prop | Type | Description |
| --- | --- | --- |
| `ref` | `React.ForwardedRef<HTMLSpanElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
