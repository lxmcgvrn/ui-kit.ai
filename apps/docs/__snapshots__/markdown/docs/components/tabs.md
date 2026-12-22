# Tabs

`Tabs` organize content into panels, showing one at a time, which a user picks from a list of tabs.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/tabs)
-   [React Aria](https://react-aria.adobe.com/Tabs)

```tsx
import { Skeleton, Tab, TabList, TabPanel, Tabs } from "@ui-kit.ai/components";

<Tabs>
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

### Tabs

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
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", TabsRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `selectedKey` | `Key` | The currently selected key in the collection (controlled). |
| `shouldFocusWrap` | `boolean` | Whether focus should wrap around when the end/start is reached. Default: `true` |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<TabsRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |

Also takes the standard props of its element.

### TabList

| Prop | Type | Description |
| --- | --- | --- |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `children` | `React.ReactNode \| ((item: T) => React.ReactNode)` | The contents of the collection. |
| `className` | `ClassNameOrFunction<TabListRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `dependencies` | `readonly any[]` | Values that should invalidate the item cache when using dynamic collections. |
| `items` | `Iterable<T>` | Item objects in the collection. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", TabListRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `style` | `StyleOrFunction<TabListRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |

Also takes the standard props of its element.

### Tab

| Prop | Type | Description |
| --- | --- | --- |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `children` | `ChildrenOrFunction<TabRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<TabRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `download` | `string \| boolean` | Causes the browser to download the linked URL. A string may be provided to suggest a file name. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#download). |
| `href` | `string` | A URL to link to. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#href). |
| `hrefLang` | `string` | Hints at the human language of the linked URL. See[MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#hreflang). |
| `id` | `Key` | The unique id of the tab. |
| `isDisabled` | `boolean` | Whether the tab is disabled. |
| `onBlur` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element loses focus. |
| `onClick` | `(e: React.MouseEvent<FocusableElement, MouseEvent>) => void` | **Not recommended – use `onPress` instead.** `onClick` is an alias for `onPress` provided for compatibility with other libraries. `onPress` provides additional event details for non-mouse interactions. |
| `onFocus` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element receives focus. |
| `onFocusChange` | `(isFocused: boolean) => void` | Handler that is called when the element's focus status changes. |
| `onHoverChange` | `(isHovering: boolean) => void` | Handler that is called when the hover state changes. |
| `onHoverEnd` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction ends. |
| `onHoverStart` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction starts. |
| `onPress` | `(e: PressEvent) => void` | Handler that is called when the press is released over the target. |
| `onPressChange` | `(isPressed: boolean) => void` | Handler that is called when the press state changes. |
| `onPressEnd` | `(e: PressEvent) => void` | Handler that is called when a press interaction ends, either over the target or when the pointer leaves the target. |
| `onPressStart` | `(e: PressEvent) => void` | Handler that is called when a press interaction starts. |
| `onPressUp` | `(e: PressEvent) => void` | Handler that is called when a press is released over the target, regardless of whether it started on the target or not. |
| `ping` | `string` | A space-separated list of URLs to ping when the link is followed. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#ping). |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `referrerPolicy` | `React.HTMLAttributeReferrerPolicy` | How much of the referrer to send when following the link. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#referrerpolicy). |
| `rel` | `string` | The relationship between the linked resource and the current page. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/rel). |
| `render` | `(props: React.DetailedHTMLProps<LinkWithRequiredHref, HTMLAnchorElement> \| React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement>, renderProps: TabRenderProps) => React.ReactElement<unknown, string \| React.JSXElementConstructor<any>>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Note: You can check if `'href' in props` in order to tell whether to render an `<a>` element. Requirements: - You must render the expected element type (e.g. if `<a>` is expected, you cannot render a `<button>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `routerOptions` | `undefined` | Options for the configured client side router. |
| `style` | `StyleOrFunction<TabRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `target` | `React.HTMLAttributeAnchorTarget` | The target window for the link. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#target). |

Also takes the standard props of its element.

### TabPanel

| Prop | Type | Description |
| --- | --- | --- |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `children` | `ChildrenOrFunction<TabPanelRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<TabPanelRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `id` | `Key` | The unique id of the tab. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", TabPanelRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `shouldForceMount` | `boolean` | Whether to mount the tab panel in the DOM even when it is not currently selected. Inactive tab panels are inert and cannot be interacted with. They must be styled appropriately so this is clear to the user visually. Default: `false` |
| `style` | `StyleOrFunction<TabPanelRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |

Also takes the standard props of its element.
