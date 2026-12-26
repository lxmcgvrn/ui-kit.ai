# ToggleButtonGroup

`ToggleButtonGroup` joins several [`ToggleButton`](https://ui-kit.ai/docs/components/toggle-button)s, and lets a user turn on one, or any number.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/toggle-button-group)
-   [React Aria](https://react-aria.adobe.com/ToggleButtonGroup)

```tsx
import { ToggleButton, ToggleButtonGroup } from "@ui-kit.ai/components";

<ToggleButtonGroup
  aria-label="View"
  defaultSelectedKeys={["week"]}
  disallowEmptySelection
>
  <ToggleButton id="day">Day</ToggleButton>
  <ToggleButton id="week">Week</ToggleButton>
  <ToggleButton id="month">Month</ToggleButton>
</ToggleButtonGroup>
```

## Examples

### Disabled

```tsx
import { ToggleButton, ToggleButtonGroup } from "@ui-kit.ai/components";

<ToggleButtonGroup aria-label="View" defaultSelectedKeys={["week"]} isDisabled>
  <ToggleButton id="day">Day</ToggleButton>
  <ToggleButton id="week">Week</ToggleButton>
  <ToggleButton id="month">Month</ToggleButton>
</ToggleButtonGroup>
```

### Multiple selection

```tsx
import { IconBell, IconBellFilled, IconMail, IconMailFilled, IconMessage, IconMessageFilled } from "@tabler/icons-react";
import { AnimatedIcon, ToggleButton, ToggleButtonGroup } from "@ui-kit.ai/components";

<ToggleButtonGroup
  aria-label="Notify me by"
  defaultSelectedKeys={["email", "push"]}
  selectionMode="multiple"
>
  <ToggleButton aria-label="Email" id="email" isIcon>
    {({ isSelected }) => (
      <AnimatedIcon aria-hidden>
        {isSelected ? <IconMailFilled /> : <IconMail />}
      </AnimatedIcon>
    )}
  </ToggleButton>
  <ToggleButton aria-label="Push notification" id="push" isIcon>
    {({ isSelected }) => (
      <AnimatedIcon aria-hidden>
        {isSelected ? <IconBellFilled /> : <IconBell />}
      </AnimatedIcon>
    )}
  </ToggleButton>
  <ToggleButton aria-label="Message" id="message" isIcon>
    {({ isSelected }) => (
      <AnimatedIcon aria-hidden>
        {isSelected ? <IconMessageFilled /> : <IconMessage />}
      </AnimatedIcon>
    )}
  </ToggleButton>
</ToggleButtonGroup>
```

### Vertical

```tsx
import { IconLayoutAlignCenter, IconLayoutAlignCenterFilled, IconLayoutAlignLeft, IconLayoutAlignLeftFilled, IconLayoutAlignRight, IconLayoutAlignRightFilled } from "@tabler/icons-react";
import { AnimatedIcon, ToggleButton, ToggleButtonGroup } from "@ui-kit.ai/components";

<ToggleButtonGroup
  aria-label="Alignment"
  defaultSelectedKeys={["left"]}
  orientation="vertical"
>
  <ToggleButton aria-label="Left" id="left" isIcon>
    {({ isSelected }) => (
      <AnimatedIcon aria-hidden>
        {isSelected ? <IconLayoutAlignLeftFilled /> : <IconLayoutAlignLeft />}
      </AnimatedIcon>
    )}
  </ToggleButton>
  <ToggleButton aria-label="Center" id="center" isIcon>
    {({ isSelected }) => (
      <AnimatedIcon aria-hidden>
        {isSelected ? (
          <IconLayoutAlignCenterFilled />
        ) : (
          <IconLayoutAlignCenter />
        )}
      </AnimatedIcon>
    )}
  </ToggleButton>
  <ToggleButton aria-label="Right" id="right" isIcon>
    {({ isSelected }) => (
      <AnimatedIcon aria-hidden>
        {isSelected ? <IconLayoutAlignRightFilled /> : <IconLayoutAlignRight />}
      </AnimatedIcon>
    )}
  </ToggleButton>
</ToggleButtonGroup>
```

## Props

### ToggleButtonGroup

| Prop | Type | Description |
| --- | --- | --- |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `children` | `ChildrenOrFunction<ToggleButtonGroupRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<ToggleButtonGroupRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `defaultSelectedKeys` | `Iterable<Key>` | The initial selected keys in the collection (uncontrolled). |
| `disallowEmptySelection` | `boolean` | Whether the collection allows empty selection. |
| `isDisabled` | `boolean` | Whether all items are disabled. |
| `onSelectionChange` | `(keys: Set<Key>) => void` | Handler that is called when the selection changes. |
| `orientation` | `Orientation` | The orientation of the the toggle button group. Default: `"horizontal"` |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", ToggleButtonGroupRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `selectedKeys` | `Iterable<Key>` | The currently selected keys in the collection (controlled). |
| `selectionMode` | `"multiple" \| "single"` | Whether single or multiple selection is enabled. Default: `"single"` |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<ToggleButtonGroupRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
