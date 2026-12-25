# FilterMenu

`FilterMenu` filters a list by one property, with a menu of its values. Put it in a `FilterMenuGroup`.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/filter-menu)

```tsx
import { IconGitMerge, IconGitPullRequest, IconGitPullRequestClosed } from "@tabler/icons-react";
import { FilterMenu, FilterMenuGroup, type FilterMenuGroupValue } from "@ui-kit.ai/components";
import { useState } from "react";

export default function FilterMenuDefault() {
  const [filters, setFilters] = useState<FilterMenuGroupValue>({});

  return (
    <FilterMenuGroup onChange={setFilters} value={filters}>
      <FilterMenu
        id="status"
        items={[
          { icon: <IconGitPullRequest />, id: "open", textValue: "Open" },
          { icon: <IconGitMerge />, id: "merged", textValue: "Merged" },
          {
            icon: <IconGitPullRequestClosed />,
            id: "closed",
            textValue: "Closed",
          },
        ]}
      >
        Status
      </FilterMenu>
      <FilterMenu
        id="package"
        items={[
          { id: "components", textValue: "components" },
          { id: "docs", textValue: "docs" },
          { id: "theme", textValue: "theme" },
        ]}
      >
        Package
      </FilterMenu>
    </FilterMenuGroup>
  );
}
```

## Examples

### Applied

A user can pick several values of a filter, or only one of them with `selectionMode="single"`.

```tsx
import { FilterMenu, FilterMenuGroup, type FilterMenuGroupValue } from "@ui-kit.ai/components";
import { useState } from "react";

export default function FilterMenuApplied() {
  const [filters, setFilters] = useState<FilterMenuGroupValue>({
    package: ["components", "docs"],
  });

  return (
    <FilterMenuGroup onChange={setFilters} value={filters}>
      <FilterMenu
        id="package"
        items={[
          { id: "components", textValue: "components" },
          { id: "docs", textValue: "docs" },
          { id: "theme", textValue: "theme" },
        ]}
      >
        Package
      </FilterMenu>
      <FilterMenu
        id="updated"
        items={[
          { id: "day", textValue: "Last 24 hours" },
          { id: "week", textValue: "Last week" },
          { id: "month", textValue: "Last month" },
        ]}
        selectionMode="single"
      >
        Updated
      </FilterMenu>
    </FilterMenuGroup>
  );
}
```

### Date range

An option can open a dialog instead of being picked, as a filter changes only with its `value`.

```tsx
import { DateFormatter, parseDate } from "@internationalized/date";
import { Button, DateInput, DateRangePicker, Dialog, DialogCloseButton, DialogContent, DialogFooter, DialogHeader, DialogModal, DialogModalOverlay, DialogTitle, FieldError, FilterMenu, FilterMenuGroup, type FilterMenuGroupValue, RangeCalendar, RangeCalendarGrid, RangeCalendarHeader } from "@ui-kit.ai/components";
import { useState } from "react";
import { Group as RACGroup } from "react-aria-components";

type Range = NonNullable<ReturnType<typeof parseRange>>;

export default function FilterMenuDateRange() {
  const [filters, setFilters] = useState<FilterMenuGroupValue>({});
  const [isOpen, setIsOpen] = useState(false);
  const [updated = ""] = filters.updated ?? [];
  const range = parseRange(updated);

  return (
    <>
      <FilterMenuGroup
        onChange={(filters) => {
          if (filters.updated?.[0] === "custom") {
            setIsOpen(true);
            return;
          }
          setFilters(filters);
        }}
        value={filters}
      >
        <FilterMenu
          id="updated"
          items={[
            { id: "day", textValue: "Last day" },
            { id: "week", textValue: "Last 7 days" },
            { id: "month", textValue: "Last 30 days" },
            ...(range == null
              ? []
              : [{ id: updated, textValue: formatRange(range) }]),
            { id: "custom", textValue: "Custom range..." },
          ]}
          selectionMode="single"
        >
          Updated
        </FilterMenu>
      </FilterMenuGroup>
      <DialogModalOverlay isOpen={isOpen} onOpenChange={setIsOpen}>
        <DialogModal>
          <DateRangeDialog
            defaultValue={range}
            onApply={({ end, start }) => {
              setFilters({ ...filters, updated: [`${start}/${end}`] });
              setIsOpen(false);
            }}
          />
        </DialogModal>
      </DialogModalOverlay>
    </>
  );
}

function DateRangeDialog({
  defaultValue,
  onApply,
}: {
  defaultValue: null | Range;
  onApply: (range: Range) => void;
}) {
  const [range, setRange] = useState(defaultValue);
  const isValid = range != null && range.start.compare(range.end) <= 0;

  return (
    <Dialog className="md:w-fit">
      <DialogHeader>
        <DialogTitle>Updated between</DialogTitle>
        <DialogCloseButton />
      </DialogHeader>
      <DialogContent>
        <DateRangePicker
          aria-label="Updated between"
          onChange={setRange}
          value={range}
        >
          <RACGroup className="grid grid-cols-2 gap-8 max-md:gap-2">
            <DateInput slot="start" />
            <DateInput slot="end" />
          </RACGroup>
          {/* Out of the flow, or Apply would move as a press clears it. */}
          <FieldError className="absolute" />
          <RangeCalendar
            className="mx-auto mt-6"
            pageBehavior="single"
            selectionAlignment="end"
            visibleDuration={{ months: 2 }}
          >
            <RangeCalendarHeader />
            {/* As tall as six weeks, so that the dialog keeps its height. */}
            <div className="flex min-h-68 gap-8 max-md:flex-col max-md:gap-4">
              <RangeCalendarGrid />
              <RangeCalendarGrid offset={{ months: 1 }} />
            </div>
          </RangeCalendar>
        </DateRangePicker>
      </DialogContent>
      <DialogFooter className="justify-end">
        <Button slot="close" variant="secondary">
          Cancel
        </Button>
        <Button
          isDisabled={!isValid}
          onPress={() => {
            if (isValid) {
              onApply(range);
            }
          }}
        >
          Apply
        </Button>
      </DialogFooter>
    </Dialog>
  );
}

function formatRange({ end, start }: Range) {
  const formatter = new DateFormatter("en-US", {
    dateStyle: "medium",
    timeZone: "UTC",
  });
  return formatter.formatRange(start.toDate("UTC"), end.toDate("UTC"));
}

/**
 * Reads a filter's value, such as `2026-06-09/2026-06-18`.
 */
function parseRange(value: string) {
  const [start, end] = value.split("/");
  if (start == null || end == null) {
    return null;
  }
  return { end: parseDate(end), start: parseDate(start) };
}
```

## Props

### FilterMenu

| Prop | Type | Description |
| --- | --- | --- |
| `children` (required) | `string` | The name of the property, such as "Status". |
| `id` (required) | `string` | The filter's unique id, as used in the `value` of its `FilterMenuGroup`. |
| `items` (required) | `Iterable<OptionsSchema<"menu">>` | The values to filter by. |
| `disabledKeys` | `Iterable<Key>` | The item keys that are disabled. These items cannot be selected, focused, or otherwise interacted with. |
| `selectionMode` | `SelectionMode` | The type of selection that is allowed in the collection. Default: `"multiple"` |

### FilterMenuGroup

| Prop | Type | Description |
| --- | --- | --- |
| `children` (required) | `React.ReactNode` | A `FilterMenu` for each property to filter by. |
| `onChange` (required) | `(value: FilterMenuGroupValue) => void` | Called with the next value when a user adds, changes or removes a filter. |
| `value` (required) | `FilterMenuGroupValue` | The ids of the picked values, by the `id` of their filter. A filter without any is left out. |

Also takes any other prop of [the `<div>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div), such as `role`, `tabIndex` or `onClick`.
