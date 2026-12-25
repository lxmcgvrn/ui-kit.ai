# RangeCalendar

`RangeCalendar` shows one or more months, where a user picks the start and the end of a range.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/range-calendar)
-   [React Aria](https://react-aria.adobe.com/RangeCalendar)

```tsx
import { parseDate } from "@internationalized/date";
import { RangeCalendar } from "@ui-kit.ai/components";

<RangeCalendar
  aria-label="Release dates"
  defaultValue={{
    end: parseDate("2026-06-18"),
    start: parseDate("2026-06-09"),
  }}
/>
```

## Usage guidelines

To set a date, create it with [`@internationalized/date`](https://react-aria.adobe.com/internationalized/date/) in a Client Component. Its dates are class instances, which React can't pass to a Client Component from a Server Component.

## Examples

### Disabled

```tsx
import { parseDate } from "@internationalized/date";
import { RangeCalendar } from "@ui-kit.ai/components";

<RangeCalendar
  aria-label="Release dates"
  defaultFocusedValue={parseDate("2026-06-09")}
  isDisabled
/>
```

### Earliest and latest dates

```tsx
import { parseDate } from "@internationalized/date";
import { RangeCalendar } from "@ui-kit.ai/components";

<RangeCalendar
  aria-label="Release dates"
  maxValue={parseDate("2026-06-26")}
  minValue={parseDate("2026-06-08")}
/>
```

### Two months

```tsx
import { parseDate } from "@internationalized/date";
import { RangeCalendar, RangeCalendarGrid, RangeCalendarHeader } from "@ui-kit.ai/components";

<RangeCalendar
  aria-label="Release dates"
  defaultValue={{
    end: parseDate("2026-07-09"),
    start: parseDate("2026-06-18"),
  }}
  visibleDuration={{ months: 2 }}
>
  <RangeCalendarHeader />
  <div className="flex gap-4 max-md:flex-col">
    <RangeCalendarGrid />
    <RangeCalendarGrid offset={{ months: 1 }} />
  </div>
</RangeCalendar>
```

## Props

### RangeCalendar

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `allowsNonContiguousRanges` | `boolean` | When combined with `isDateUnavailable`, determines whether non-contiguous ranges, i.e. ranges containing unavailable dates, may be selected. |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `autoFocus` | `boolean` | Whether to automatically focus the calendar when it mounts. Default: `false` |
| `children` | `ChildrenOrFunction<RangeCalendarRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. Default: `( <> <RangeCalendarHeader /> <RangeCalendarGrid /> </> )` |
| `className` | `ClassNameOrFunction<RangeCalendarRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `commitBehavior` | `"clear" \| "reset" \| "select"` | Controls the behavior when a pointer is released outside the calendar or a blur occurs mid selection: - `clear`: clear the currently selected range of dates. - `reset`: reset the selection to the previously selected range of dates. - `select`: select the currently hovered range of dates. Default: `"select"` |
| `createCalendar` | `(identifier: CalendarIdentifier) => Calendar` | A function to create a new [Calendar](https://react-spectrum.adobe.com/internationalized/date/Calendar.html) object for a given calendar identifier. If not provided, the `createCalendar` function from `@internationalized/date` will be used. |
| `defaultFocusedValue` | `DateValue \| null` | The date that is focused when the calendar first mounts (uncontrolled). |
| `defaultValue` | `RangeValue<T> \| null` | The default value (uncontrolled). |
| `firstDayOfWeek` | `"fri" \| "mon" \| "sat" \| "sun" \| "thu" \| "tue" \| "wed"` | The day that starts the week. |
| `focusedValue` | `DateValue \| null` | Controls the currently focused date within the calendar. |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `isDateUnavailable` | `(date: DateValue, anchorDate: CalendarDate \| null) => boolean` | Callback that is called for each date of the calendar. If it returns true, then the date is unavailable. The second argument provides the current selection anchor date, if any. This can be used to adjust the available dates based on the user's first selected date. |
| `isDisabled` | `boolean` | Whether the calendar is disabled. Default: `false` |
| `isInvalid` | `boolean` | Whether the current selection is invalid according to application logic. |
| `isReadOnly` | `boolean` | Whether the calendar value is immutable. Default: `false` |
| `maxValue` | `DateValue \| null` | The maximum allowed date that a user may select. |
| `minValue` | `DateValue \| null` | The minimum allowed date that a user may select. |
| `onChange` | `(value: RangeValue<MappedDateValue<T>>) => void` | Handler that is called when the value changes. |
| `onFocusChange` | `(date: CalendarDate) => void` | Handler that is called when the focused date changes. |
| `pageBehavior` | `PageBehavior` | Controls the behavior of paging. Pagination either works by advancing the visible page by visibleDuration (default) or one unit of visibleDuration. Default: `visible` |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", RangeCalendarRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `selectionAlignment` | `"center" \| "end" \| "start"` | Determines the alignment of the visible months on initial render based on the current selection or current date if there is no selection. Default: `"center"` |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<RangeCalendarRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `value` | `RangeValue<T> \| null` | The current value (controlled). |
| `visibleDuration` | `DateDuration` | The amount of days that will be displayed at once. This affects how pagination works. Default: `{ months: 1 }` |
| `weeksInMonth` | `number` | The number of weeks in a month. This overrides the default set by the locale. |

### RangeCalendarHeader

Takes any prop common to [all elements](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes), such as `className`, `role`, `tabIndex` or `onClick`.

### RangeCalendarGrid

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |
| `offset` | `DateDuration` | An offset from the beginning of the visible date range that this CalendarGrid should display. Useful when displaying more than one month at a time. |
| `ref` | `React.ForwardedRef<HTMLTableElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"table", undefined>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `style` | `React.CSSProperties` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. |
| `weekdayStyle` | `"long" \| "narrow" \| "short"` | The style of weekday names to display in the calendar grid header, e.g. single letter, abbreviation, or full day name. Default: `"narrow"` |
