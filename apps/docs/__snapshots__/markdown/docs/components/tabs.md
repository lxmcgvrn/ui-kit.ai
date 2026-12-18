# Tabs

`Tabs` organize content into panels, showing one at a time, which a user picks from a list of tabs.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/tabs)
-   [React Aria](https://react-aria.adobe.com/Tabs)

```tsx
import { Skeleton, Tab, TabList, TabPanel, Tabs } from "@ui-kit.ai/components";

<Tabs className="w-full">
  <TabList aria-label="Tabs" className="mb-2">
    <Tab id="tab-1">Tab 1</Tab>
    <Tab id="tab-2">Tab 2</Tab>
    <Tab id="tab-3">Tab 3</Tab>
  </TabList>
  <TabPanel id="tab-1">
    <div className="bg-base-raised border-default w-full rounded-lg border border-dashed p-4">
      <div className="mb-4 flex items-center justify-start gap-2">
        <Skeleton className="size-10 rounded-full" />
        <Skeleton className="h-6 w-24 rounded-sm" />
      </div>
      <Skeleton className="mb-4 h-4 w-full rounded-sm" />
      <Skeleton className="mb-4 h-4 w-full rounded-sm" />
      <Skeleton className="h-4 w-1/3 rounded-sm" />
    </div>
  </TabPanel>
  <TabPanel id="tab-2">
    <div className="bg-base-raised border-default w-full rounded-lg border border-dashed p-4">
      <div className="mb-4 flex items-center justify-start gap-2">
        <Skeleton className="size-10 rounded-full" />
        <Skeleton className="h-6 w-24 rounded-sm" />
      </div>
      <Skeleton className="mb-4 h-4 w-full rounded-sm" />
      <Skeleton className="mb-4 h-4 w-full rounded-sm" />
      <Skeleton className="h-4 w-1/3 rounded-sm" />
    </div>
  </TabPanel>
  <TabPanel id="tab-3">
    <div className="bg-base-raised border-default w-full rounded-lg border border-dashed p-4">
      <div className="mb-4 flex items-center justify-start gap-2">
        <Skeleton className="size-10 rounded-full" />
        <Skeleton className="h-6 w-24 rounded-sm" />
      </div>
      <Skeleton className="mb-4 h-4 w-full rounded-sm" />
      <Skeleton className="mb-4 h-4 w-full rounded-sm" />
      <Skeleton className="h-4 w-1/3 rounded-sm" />
    </div>
  </TabPanel>
</Tabs>
```

## Examples

### Vertical orientation

```tsx
import { Skeleton, Tab, TabList, TabPanel, Tabs } from "@ui-kit.ai/components";

<Tabs orientation="vertical">
  <TabList aria-label="Tabs" className="mr-2">
    <Tab id="tab-1">Tab 1</Tab>
    <Tab id="tab-2">Tab 2</Tab>
    <Tab id="tab-3">Tab 3</Tab>
  </TabList>
  <TabPanel id="tab-1">
    <div className="bg-base-raised border-default w-full rounded-lg border border-dashed p-4">
      <div className="mb-4 flex items-center justify-start gap-2">
        <Skeleton className="size-10 rounded-full" />
        <Skeleton className="h-6 w-24 rounded-sm" />
      </div>
      <Skeleton className="mb-4 h-4 w-full rounded-sm" />
      <Skeleton className="mb-4 h-4 w-full rounded-sm" />
      <Skeleton className="h-4 w-1/3 rounded-sm" />
    </div>
  </TabPanel>
  <TabPanel id="tab-2">
    <div className="bg-base-raised border-default w-full rounded-lg border border-dashed p-4">
      <div className="mb-4 flex items-center justify-start gap-2">
        <Skeleton className="size-10 rounded-full" />
        <Skeleton className="h-6 w-24 rounded-sm" />
      </div>
      <Skeleton className="mb-4 h-4 w-full rounded-sm" />
      <Skeleton className="mb-4 h-4 w-full rounded-sm" />
      <Skeleton className="h-4 w-1/3 rounded-sm" />
    </div>
  </TabPanel>
  <TabPanel id="tab-3">
    <div className="bg-base-raised border-default w-full rounded-lg border border-dashed p-4">
      <div className="mb-4 flex items-center justify-start gap-2">
        <Skeleton className="size-10 rounded-full" />
        <Skeleton className="h-6 w-24 rounded-sm" />
      </div>
      <Skeleton className="mb-4 h-4 w-full rounded-sm" />
      <Skeleton className="mb-4 h-4 w-full rounded-sm" />
      <Skeleton className="h-4 w-1/3 rounded-sm" />
    </div>
  </TabPanel>
</Tabs>
```

## Props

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

`children`

```ts
| React.ReactNode
| ((
    values: TabsRenderProps & {
      defaultChildren: React.ReactNode
    },
  ) => React.ReactNode)
```

The children of the component. A function may be provided to alter the children based on component state.

`className`

```ts
| string
| ((
    values: TabsRenderProps & {
      defaultClassName: string | undefined
    },
  ) => string)
```

The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state.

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

`id`

```ts
string
```

The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id).

`isDisabled`

```ts
boolean
```

Whether the TabList is disabled. Shows that a selection exists, but is not available in that circumstance.

`keyboardActivation`

```ts
"manual" | "automatic"
```

Default: `"automatic"`

Whether tabs are activated automatically on focus or manually.

`onSelectionChange`

```ts
(key: Key) => void
```

Handler that is called when the selection changes.

`orientation`

```ts
Orientation
```

Default: `"horizontal"`

The orientation of the tabs.

`selectedKey`

```ts
Key | null
```

The currently selected key in the collection (controlled).

`slot`

```ts
string | null
```

A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent.

`style`

```ts
| React.CSSProperties
| ((
    values: TabsRenderProps & {
      defaultStyle: React.CSSProperties
    },
  ) => React.CSSProperties | undefined)
```

The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state.
