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

### Many tabs

```tsx
import { Tab, TabList, TabPanel, Tabs } from "@ui-kit.ai/components";

<Tabs className="w-80">
  <TabList aria-label="Project" className="mb-2">
    <Tab id="overview">Overview</Tab>
    <Tab id="activity">Activity</Tab>
    <Tab id="members">Members</Tab>
    <Tab id="billing">Billing</Tab>
    <Tab id="settings">Settings</Tab>
  </TabList>
  <TabPanel id="overview">What the project is for</TabPanel>
  <TabPanel id="activity">What changed this week</TabPanel>
  <TabPanel id="members">Who works on it</TabPanel>
  <TabPanel id="billing">What it costs</TabPanel>
  <TabPanel id="settings">Its name and who can see it</TabPanel>
</Tabs>
```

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

| Prop | Type | Description |
| --- | --- | --- |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `children` | `ChildrenOrFunction<TabsRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<TabsRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `defaultSelectedKey` | `Key` | The initial selected keys in the collection (uncontrolled). |
| `disabledKeys` | `Iterable<Key>` | The item keys that are disabled. These items cannot be selected, focused, or otherwise interacted with. |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `isDisabled` | `boolean` | Whether the TabList is disabled. Shows that a selection exists, but is not available in that circumstance. |
| `keyboardActivation` | `"automatic" \| "manual"` | Whether tabs are activated automatically on focus or manually. Default: `"automatic"` |
| `onSelectionChange` | `(key: Key) => void` | Handler that is called when the selection changes. |
| `orientation` | `Orientation` | The orientation of the tabs. Default: `"horizontal"` |
| `render` | `DOMRenderFunction<"div", TabsRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `selectedKey` | `Key` | The currently selected key in the collection (controlled). |
| `shouldFocusWrap` | `boolean` | Whether focus should wrap around when the end/start is reached. Default: `true` |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<TabsRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |

Also takes the standard props of its element.
