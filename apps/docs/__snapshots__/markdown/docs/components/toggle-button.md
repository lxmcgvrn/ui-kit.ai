# ToggleButton

`ToggleButton` turns something on or off, such as bold text, and stays pressed in while it is on.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/toggle-button)
-   [React Aria](https://react-aria.adobe.com/ToggleButton)

```tsx
import { IconPin, IconPinFilled } from "@tabler/icons-react";
import { AnimatedIcon, ToggleButton } from "@ui-kit.ai/components";

<ToggleButton defaultSelected>
  {({ isSelected }) => (
    <>
      <AnimatedIcon aria-hidden>
        {isSelected ? <IconPinFilled /> : <IconPin />}
      </AnimatedIcon>
      Pin
    </>
  )}
</ToggleButton>
```

## Examples

### Disabled

```tsx
import { ToggleButton } from "@ui-kit.ai/components";

<ToggleButton defaultSelected isDisabled>
  Pin
</ToggleButton>
<ToggleButton isDisabled>Mute</ToggleButton>
```

### Icon

```tsx
import { IconPin, IconPinFilled } from "@tabler/icons-react";
import { AnimatedIcon, ToggleButton } from "@ui-kit.ai/components";

<ToggleButton aria-label="Pin" defaultSelected isIcon>
  {({ isSelected }) => (
    <AnimatedIcon aria-hidden>
      {isSelected ? <IconPinFilled /> : <IconPin />}
    </AnimatedIcon>
  )}
</ToggleButton>
```

### Tertiary

```tsx
import { IconPin, IconPinFilled } from "@tabler/icons-react";
import { AnimatedIcon, ToggleButton } from "@ui-kit.ai/components";

<ToggleButton defaultSelected variant="tertiary">
  {({ isSelected }) => (
    <>
      <AnimatedIcon aria-hidden>
        {isSelected ? <IconPinFilled /> : <IconPin />}
      </AnimatedIcon>
      Pin
    </>
  )}
</ToggleButton>
```

## Props

### ToggleButton

| Prop | Type | Description |
| --- | --- | --- |
| `aria-controls` | `string` | Identifies the element (or elements) whose contents or presence are controlled by the current element. |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-disabled` | `"false" \| "true" \| boolean` | Indicates whether the element is disabled to users of assistive technology. |
| `aria-expanded` | `"false" \| "true" \| boolean` | Indicates whether the element, or another grouping element it controls, is currently expanded or collapsed. |
| `aria-haspopup` | `"dialog" \| "false" \| "grid" \| "listbox" \| "menu" \| "tree" \| "true" \| boolean` | Indicates the availability and type of interactive popup element, such as menu or dialog, that can be triggered by an element. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `aria-pressed` | `"false" \| "mixed" \| "true" \| boolean` | Indicates the current "pressed" state of toggle buttons. |
| `autoFocus` | `boolean` | Whether the element should receive focus on render. |
| `children` | `ChildrenOrFunction<ToggleButtonRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<ToggleButtonRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `defaultSelected` | `boolean` | Whether the element should be selected (uncontrolled). |
| `excludeFromTabOrder` | `boolean` | Whether to exclude the element from the sequential tab order. If true, the element will not be focusable via the keyboard by tabbing. This should be avoided except in rare scenarios where an alternative means of accessing the element or its functionality via the keyboard is available. |
| `id` | `Key` | When used in a ToggleButtonGroup, an identifier for the item in `selectedKeys`. When used standalone, a DOM id. |
| `isDisabled` | `boolean` | Whether the button is disabled. |
| `isIcon` | `boolean` | Whether the button is a square that holds only an icon. Give it an `aria-label`, as it has no text to name it. Default: `false` |
| `isSelected` | `boolean` | Whether the element should be selected (controlled). |
| `onBlur` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element loses focus. |
| `onChange` | `(isSelected: boolean) => void` | Handler that is called when the element's selection state changes. |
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
| `render` | `DOMRenderFunction<"button", ToggleButtonRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<ToggleButtonRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `variant` | `Exclude<ButtonProps["variant"], "primary">` | How prominent the button is: `secondary` has a border, and `tertiary` has none, such as in a toolbar. Default: `"secondary"` |
