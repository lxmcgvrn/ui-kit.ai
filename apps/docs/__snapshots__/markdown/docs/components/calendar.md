# Calendar

`Calendar` shows the days of a month, for a user to pick one with a click or with the arrow keys.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/calendar)
-   [React Aria](https://react-aria.adobe.com/Calendar)

```tsx
import { parseDate } from "@internationalized/date";
import { Calendar } from "@ui-kit.ai/components";

<Calendar aria-label="Release date" defaultValue={parseDate("2026-06-18")} />
```

## Usage guidelines

To set a date, create it with [`@internationalized/date`](https://react-aria.adobe.com/internationalized/date/) in a Client Component. Its dates are class instances, which React can't pass to a Client Component from a Server Component.

## Examples

### Disabled

```tsx
import { parseDate } from "@internationalized/date";
import { Calendar } from "@ui-kit.ai/components";

<Calendar
  aria-label="Release date"
  defaultValue={parseDate("2026-06-18")}
  isDisabled
/>
```

### Earliest and latest dates

```tsx
import { parseDate } from "@internationalized/date";
import { Calendar } from "@ui-kit.ai/components";

<Calendar
  aria-label="Release date"
  maxValue={parseDate("2026-06-26")}
  minValue={parseDate("2026-06-08")}
/>
```

### Month and year

```tsx
import type { ComponentProps } from "react";

import { parseDate } from "@internationalized/date";
import { Calendar, CalendarGrid, Select, SelectButton } from "@ui-kit.ai/components";
import { CalendarMonthPicker as RACCalendarMonthPicker, CalendarYearPicker as RACCalendarYearPicker } from "react-aria-components";

type PickerProps = Parameters<
  ComponentProps<
    typeof RACCalendarMonthPicker | typeof RACCalendarYearPicker
  >["children"]
>[0];

export default function CalendarMonthAndYear() {
  return (
    <Calendar
      aria-label="Birthday"
      defaultValue={parseDate("1994-06-18")}
      maxValue={parseDate("2026-06-18")}
    >
      <div className="mb-2 flex gap-2">
        <RACCalendarMonthPicker format="short">
          {(props) => <PickerSelect {...props} />}
        </RACCalendarMonthPicker>
        <RACCalendarYearPicker>
          {(props) => <PickerSelect {...props} />}
        </RACCalendarYearPicker>
      </div>
      <CalendarGrid className="*:[caption]:sr-only" />
    </Calendar>
  );
}

function PickerSelect({ items, onChange, value, ...props }: PickerProps) {
  return (
    <Select
      {...props}
      items={items.map(({ formatted, id }) => ({
        id: String(id),
        textValue: formatted,
      }))}
      onChange={(id) => {
        onChange(Number(id));
      }}
      value={String(value)}
    >
      <SelectButton />
    </Select>
  );
}
```

### Several dates

```tsx
import { parseDate } from "@internationalized/date";
import { Calendar } from "@ui-kit.ai/components";

<Calendar
  aria-label="Release dates"
  defaultValue={[parseDate("2026-06-04"), parseDate("2026-06-18")]}
  selectionMode="multiple"
/>
```

### Two months

```tsx
import { parseDate } from "@internationalized/date";
import { Calendar, CalendarGrid, CalendarHeader } from "@ui-kit.ai/components";

<Calendar
  aria-label="Release date"
  defaultValue={parseDate("2026-06-18")}
  visibleDuration={{ months: 2 }}
>
  <CalendarHeader />
  <div className="flex gap-4 max-md:flex-col">
    <CalendarGrid />
    <CalendarGrid offset={{ months: 1 }} />
  </div>
</Calendar>
```

## Props

### Calendar

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `autoFocus` | `boolean` | Whether to automatically focus the calendar when it mounts. Default: `false` |
| `children` | `ChildrenOrFunction<CalendarRenderProps<M>>` | The children of the component. A function may be provided to alter the children based on component state. Default: `( <> <CalendarHeader /> <CalendarGrid /> </> )` |
| `className` | `ClassNameOrFunction<CalendarRenderProps<M>>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `createCalendar` | `(identifier: CalendarIdentifier) => Calendar` | A function to create a new [Calendar](https://react-spectrum.adobe.com/internationalized/date/Calendar.html) object for a given calendar identifier. If not provided, the `createCalendar` function from `@internationalized/date` will be used. |
| `defaultFocusedValue` | `DateValue \| null` | The date that is focused when the calendar first mounts (uncontrolled). |
| `defaultValue` | `CalendarValueType<T \| null, M>` | The default value (uncontrolled). |
| `firstDayOfWeek` | `"fri" \| "mon" \| "sat" \| "sun" \| "thu" \| "tue" \| "wed"` | The day that starts the week. |
| `focusedValue` | `DateValue \| null` | Controls the currently focused date within the calendar. |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `isDateUnavailable` | `(date: DateValue) => boolean` | Callback that is called for each date of the calendar. If it returns true, then the date is unavailable. |
| `isDisabled` | `boolean` | Whether the calendar is disabled. Default: `false` |
| `isInvalid` | `boolean` | Whether the current selection is invalid according to application logic. |
| `isReadOnly` | `boolean` | Whether the calendar value is immutable. Default: `false` |
| `maxValue` | `DateValue \| null` | The maximum allowed date that a user may select. |
| `minValue` | `DateValue \| null` | The minimum allowed date that a user may select. |
| `onChange` | `(value: CalendarValueType<MappedDateValue<T>, M>) => void` | Handler that is called when the value changes. |
| `onFocusChange` | `(date: CalendarDate) => void` | Handler that is called when the focused date changes. |
| `pageBehavior` | `PageBehavior` | Controls the behavior of paging. Pagination either works by advancing the visible page by visibleDuration (default) or one unit of visibleDuration. Default: `visible` |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", CalendarRenderProps<M>>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `selectionAlignment` | `"center" \| "end" \| "start"` | Determines the alignment of the visible months on initial render based on the current selection or current date if there is no selection. Default: `"center"` |
| `selectionMode` | `M` | Whether single or multiple selection is enabled. Default: `"single"` |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<CalendarRenderProps<M>>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `value` | `CalendarValueType<T \| null, M>` | The current value (controlled). |
| `visibleDuration` | `DateDuration` | The amount of days that will be displayed at once. This affects how pagination works. Default: `{ months: 1 }` |
| `weeksInMonth` | `number` | The number of weeks in a month. This overrides the default set by the locale. |

### CalendarHeader

Takes any prop common to [all elements](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes), such as `className`, `role`, `tabIndex` or `onClick`.

### CalendarGrid

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |
| `offset` | `DateDuration` | An offset from the beginning of the visible date range that this CalendarGrid should display. Useful when displaying more than one month at a time. |
| `ref` | `React.ForwardedRef<HTMLTableElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"table", undefined>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `style` | `React.CSSProperties` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. |
| `weekdayStyle` | `"long" \| "narrow" \| "short"` | The style of weekday names to display in the calendar grid header, e.g. single letter, abbreviation, or full day name. Default: `"narrow"` |
