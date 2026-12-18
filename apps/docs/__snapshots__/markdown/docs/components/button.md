# Button

`Button` performs an action when a user presses it with a mouse, by touch or with the keyboard.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/button)
-   [React Aria](https://react-aria.adobe.com/Button)

```tsx
import { Button } from "@ui-kit.ai/components";

<div className="flex gap-2">
  <Button variant="primary">Primary</Button>
  <Button variant="secondary">Secondary</Button>
  <Button variant="tertiary">Tertiary</Button>
</div>
```

## Examples

### Disabled

```tsx
import { Button } from "@ui-kit.ai/components";

<div className="flex gap-2">
  <Button isDisabled variant="primary">
    Primary
  </Button>
  <Button isDisabled variant="secondary">
    Secondary
  </Button>
  <Button isDisabled variant="tertiary">
    Tertiary
  </Button>
</div>
```

### Icon button

```tsx
import { Button } from "@ui-kit.ai/components";
import { StarIcon } from "lucide-react";

<div className="flex gap-2">
  <Button aria-label="button" isIcon variant="primary">
    <StarIcon />
  </Button>
  <Button aria-label="button" isIcon variant="secondary">
    <StarIcon />
  </Button>
  <Button aria-label="button" isIcon variant="tertiary">
    <StarIcon />
  </Button>
</div>
```

### Intent: Error

```tsx
import { Button } from "@ui-kit.ai/components";

<div className="flex gap-2">
  <Button intent="error" variant="primary">
    Primary
  </Button>
  <Button intent="error" variant="secondary">
    Secondary
  </Button>
  <Button intent="error" variant="tertiary">
    Tertiary
  </Button>
</div>
```

### Intent: Success

```tsx
import { Button } from "@ui-kit.ai/components";

<div className="flex gap-2">
  <Button intent="success" variant="primary">
    Primary
  </Button>
  <Button intent="success" variant="secondary">
    Secondary
  </Button>
  <Button intent="success" variant="tertiary">
    Tertiary
  </Button>
</div>
```

### Intent: Warning

```tsx
import { Button } from "@ui-kit.ai/components";

<div className="flex gap-2">
  <Button intent="warning" variant="primary">
    Primary
  </Button>
  <Button intent="warning" variant="secondary">
    Secondary
  </Button>
  <Button intent="warning" variant="tertiary">
    Tertiary
  </Button>
</div>
```

### Slot (left)

```tsx
import { Button } from "@ui-kit.ai/components";
import { StarIcon } from "lucide-react";

<div className="flex gap-2">
  <Button slotLeft={<StarIcon />} variant="primary">
    Primary
  </Button>
  <Button slotLeft={<StarIcon />} variant="secondary">
    Secondary
  </Button>
  <Button slotLeft={<StarIcon />} variant="tertiary">
    Tertiary
  </Button>
</div>
```

### Slot (right)

```tsx
import { Button } from "@ui-kit.ai/components";
import { StarIcon } from "lucide-react";

<div className="flex gap-2">
  <Button slotRight={<StarIcon />} variant="primary">
    Primary
  </Button>
  <Button slotRight={<StarIcon />} variant="secondary">
    Secondary
  </Button>
  <Button slotRight={<StarIcon />} variant="tertiary">
    Tertiary
  </Button>
</div>
```

## Props

`aria-controls`

```ts
string
```

Identifies the element (or elements) whose contents or presence are controlled by the current element.

`aria-current`

```ts
| boolean
| "true"
| "false"
| "page"
| "step"
| "location"
| "date"
| "time"
```

Indicates whether this element represents the current item within a container or set of related elements.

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

`aria-expanded`

```ts
boolean | "true" | "false"
```

Indicates whether the element, or another grouping element it controls, is currently expanded or collapsed.

`aria-haspopup`

```ts
| boolean
| "true"
| "false"
| "menu"
| "listbox"
| "tree"
| "grid"
| "dialog"
```

Indicates the availability and type of interactive popup element, such as menu or dialog, that can be triggered by an element.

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

`aria-pressed`

```ts
boolean | "true" | "false" | "mixed"
```

Indicates the current "pressed" state of toggle buttons.

`autoFocus`

```ts
boolean
```

Whether the element should receive focus on render.

`children`

```ts
| React.ReactNode
| ((
    values: ButtonRenderProps & {
      defaultChildren: React.ReactNode
    },
  ) => React.ReactNode)
```

The children of the component. A function may be provided to alter the children based on component state.

`className`

```ts
| string
| ((
    values: ButtonRenderProps & {
      defaultClassName: string | undefined
    },
  ) => string)
```

The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state.

`excludeFromTabOrder`

```ts
boolean
```

Whether to exclude the element from the sequential tab order. If true, the element will not be focusable via the keyboard by tabbing. This should be avoided except in rare scenarios where an alternative means of accessing the element or its functionality via the keyboard is available.

`form`

```ts
string
```

The `<form>` element to associate the button with. The value of this attribute must be the id of a `<form>` in the same document.

`formAction`

```ts
string
```

The URL that processes the information submitted by the button. Overrides the action attribute of the button's form owner.

`formEncType`

```ts
string
```

Indicates how to encode the form data that is submitted.

`formMethod`

```ts
string
```

Indicates the HTTP method used to submit the form.

`formNoValidate`

```ts
boolean
```

Indicates that the form is not to be validated when it is submitted.

`formTarget`

```ts
string
```

Overrides the target attribute of the button's form owner.

`id`

```ts
string
```

The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id).

`intent`

```ts
Intent
```

The [intent](https://ui-kit.ai/docs/getting-started/theme#intent-api) to express, which restyles the element in its semantic color.

`isDisabled`

```ts
boolean
```

Whether the button is disabled.

`isIcon`

```ts
boolean
```

Default: `false`

Whether the button is a square that holds only an icon. Give it an `aria-label`, as it has no text to name it.

`isPending`

```ts
boolean
```

Whether the button is in a pending state. This disables press and hover events while retaining focusability, and announces the pending state to screen readers.

`name`

```ts
string
```

Submitted as a pair with the button's value as part of the form data.

`onBlur`

```ts
(e: React.FocusEvent<Element, Element>) => void
```

Handler that is called when the element loses focus.

`onClick`

```ts
(
  e: React.MouseEvent<FocusableElement, MouseEvent>,
) => void
```

**Not recommended – use `onPress` instead.** `onClick` is an alias for `onPress` provided for compatibility with other libraries. `onPress` provides additional event details for non-mouse interactions.

`onFocus`

```ts
(e: React.FocusEvent<Element, Element>) => void
```

Handler that is called when the element receives focus.

`onFocusChange`

```ts
(isFocused: boolean) => void
```

Handler that is called when the element's focus status changes.

`onHoverChange`

```ts
(isHovering: boolean) => void
```

Handler that is called when the hover state changes.

`onHoverEnd`

```ts
(e: HoverEvent) => void
```

Handler that is called when a hover interaction ends.

`onHoverStart`

```ts
(e: HoverEvent) => void
```

Handler that is called when a hover interaction starts.

`onKeyDown`

```ts
(e: KeyboardEvent) => void
```

Handler that is called when a key is pressed.

`onKeyUp`

```ts
(e: KeyboardEvent) => void
```

Handler that is called when a key is released.

`onPress`

```ts
(e: PressEvent) => void
```

Handler that is called when the press is released over the target.

`onPressChange`

```ts
(isPressed: boolean) => void
```

Handler that is called when the press state changes.

`onPressEnd`

```ts
(e: PressEvent) => void
```

Handler that is called when a press interaction ends, either over the target or when the pointer leaves the target.

`onPressStart`

```ts
(e: PressEvent) => void
```

Handler that is called when a press interaction starts.

`onPressUp`

```ts
(e: PressEvent) => void
```

Handler that is called when a press is released over the target, regardless of whether it started on the target or not.

`preventFocusOnPress`

```ts
boolean
```

Whether to prevent focus from moving to the button when pressing it.

Caution, this can make the button inaccessible and should only be used when alternative keyboard interaction is provided, such as ComboBox's MenuTrigger or a NumberField's increment/decrement control.

`ref`

```ts
React.ForwardedRef<HTMLButtonElement>
```

A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.

`slot`

```ts
string | null
```

A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent.

`slotLeft`

```ts
React.JSX.Element
```

A decorative element, such as an icon, before the content, with less padding on that side.

`slotRight`

```ts
React.JSX.Element
```

A decorative element, such as an icon, after the content, with less padding on that side.

`style`

```ts
| React.CSSProperties
| ((
    values: ButtonRenderProps & {
      defaultStyle: React.CSSProperties
    },
  ) => React.CSSProperties | undefined)
```

The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state.

`type`

```ts
"button" | "submit" | "reset"
```

Default: `"button"`

The behavior of the button when used in an HTML form.

`value`

```ts
string
```

The value associated with the button's name when it's submitted with the form data.

`variant`

```ts
"primary" | "secondary" | "tertiary"
```

Default: `"primary"`

How prominent the button is: `primary` for a page's main action, `secondary` for others, such as Cancel, and `tertiary` for the least important, such as Learn more.
