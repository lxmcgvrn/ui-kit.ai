# Tooltip

`Tooltip` shows a short description of an element while a user hovers over it or has it focused.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/tooltip)
-   [React Aria](https://react-aria.adobe.com/Tooltip)

```tsx
import { Tooltip, TooltipInfoButton, TooltipTrigger } from "@ui-kit.ai/components";

<TooltipTrigger defaultOpen>
  <TooltipInfoButton />
  <Tooltip placement="top">Only you can see this</Tooltip>
</TooltipTrigger>
```

## Usage guidelines

Use a `Tooltip` for a few words that help, but that nobody has to read. It opens on hover and keyboard focus, so never on a touchscreen. Put anything essential on the page, or in a `Popover`.

### Dos and don'ts

-   **Do:** Give an icon button its own `aria-label`, as a tooltip describes it but doesn't name it.
-   **Do:** Keep it to one short sentence, as it closes once the pointer or the focus moves away.
-   **Don't:** Put a link or a button in a tooltip, where a keyboard can't reach it. Use a `Popover`.
-   **Don't:** Explain a disabled button in a tooltip: it can't be hovered or focused, so it won't open.

## Examples

### Delay

```tsx
import { Button, Tooltip, TooltipTrigger } from "@ui-kit.ai/components";

<TooltipTrigger delay={1000}>
  <Button variant="secondary">Preview</Button>
  <Tooltip>Opens in a new tab</Tooltip>
</TooltipTrigger>
```

### Description

```tsx
import { Button, Tooltip, TooltipTrigger } from "@ui-kit.ai/components";

<TooltipTrigger>
  <Button variant="secondary">1.4.0</Button>
  <Tooltip>
    <div>
      <p>Latest version</p>
      <p className="text-lo-contrast">Published 2 days ago</p>
    </div>
  </Tooltip>
</TooltipTrigger>
```

### Icon button

```tsx
import { IconLink } from "@tabler/icons-react";
import { Button, Tooltip, TooltipTrigger } from "@ui-kit.ai/components";

<TooltipTrigger>
  <Button aria-label="Copy link" isIcon variant="secondary">
    <IconLink />
  </Button>
  <Tooltip>Copy link</Tooltip>
</TooltipTrigger>
```

### In a label

```tsx
import { Input, Label, TextField, Tooltip, TooltipInfoButton, TooltipTrigger } from "@ui-kit.ai/components";

<TextField className="w-full max-w-sm">
  <Label>
    Package name
    <TooltipTrigger>
      <TooltipInfoButton />
      <Tooltip>Up to 214 lowercase characters</Tooltip>
    </TooltipTrigger>
  </Label>
  <Input />
</TextField>
```

### Keyboard shortcut

```tsx
import { Button, Kbd, Tooltip, TooltipTrigger } from "@ui-kit.ai/components";

<TooltipTrigger>
  <Button variant="secondary">Search</Button>
  <Tooltip>
    Search the docs
    <Kbd>⌘K</Kbd>
  </Tooltip>
</TooltipTrigger>
```

### Link

```tsx
import { Link, Tooltip, TooltipTrigger } from "@ui-kit.ai/components";

<TooltipTrigger>
  <Link href="https://react-aria.adobe.com/Tooltip">React Aria</Link>
  <Tooltip>react-aria.adobe.com</Tooltip>
</TooltipTrigger>
```

### Long text

```tsx
import { Button, Tooltip, TooltipTrigger } from "@ui-kit.ai/components";

<TooltipTrigger>
  <Button variant="secondary">Deprecate</Button>
  <Tooltip>
    Anyone who installs this version gets a warning, but it stays available
  </Tooltip>
</TooltipTrigger>
```

### Placement

```tsx
import { IconArrowDown, IconArrowDownLeft, IconArrowDownRight, IconArrowLeft, IconArrowRight, IconArrowUp, IconArrowUpLeft, IconArrowUpRight } from "@tabler/icons-react";
import { Button, Tooltip, TooltipTrigger } from "@ui-kit.ai/components";

const PLACEMENTS = [
  { icon: <IconArrowUpLeft />, placement: "top left" },
  { icon: <IconArrowUp />, placement: "top" },
  { icon: <IconArrowUpRight />, placement: "top right" },
  { icon: <IconArrowLeft />, placement: "left" },
  { icon: <IconArrowRight />, placement: "right" },
  { icon: <IconArrowDownLeft />, placement: "bottom left" },
  { icon: <IconArrowDown />, placement: "bottom" },
  { icon: <IconArrowDownRight />, placement: "bottom right" },
] as const;

{PLACEMENTS.map(({ icon, placement }) => (
  <TooltipTrigger key={placement}>
    <Button
      aria-label={placement}
      className={placement === "right" ? "col-start-3" : undefined}
      isIcon
      variant="secondary"
    >
      {icon}
    </Button>
    <Tooltip placement={placement}>{placement}</Tooltip>
  </TooltipTrigger>
))}
```

### Trigger

```tsx
import { Button, Tooltip, TooltipTrigger } from "@ui-kit.ai/components";

<TooltipTrigger>
  <Button>Publish</Button>
  <Tooltip>Publishes to npm</Tooltip>
</TooltipTrigger>
```

## Props

### Tooltip

| Prop | Type | Description |
| --- | --- | --- |
| `children` (required) | `React.ReactNode` | The tooltip's content. |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `arrowBoundaryOffset` | `number` | The minimum distance the arrow's edge should be from the edge of the overlay element. Default: `0` |
| `className` | `ClassNameOrFunction<TooltipRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `containerPadding` | `number` | The placement padding that should be applied between the element and its surrounding container. Default: `12` |
| `crossOffset` | `number` | The additional offset applied along the cross axis between the element and its anchor element. Default: `0` |
| `defaultOpen` | `boolean` | Whether the overlay is open by default (uncontrolled). |
| `isEntering` | `boolean` | Whether the tooltip is currently performing an entry animation. |
| `isExiting` | `boolean` | Whether the tooltip is currently performing an exit animation. |
| `isOpen` | `boolean` | Whether the element is rendered. |
| `offset` | `number` | The additional offset applied along the main axis between the element and its anchor element. Default: `0` |
| `onOpenChange` | `(isOpen: boolean) => void` | Handler that is called when the overlay's open state changes. |
| `placement` | `Placement` | The placement of the tooltip with respect to the trigger. Default: `"top"` |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", TooltipRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `shouldFlip` | `boolean` | Whether the element should flip its orientation (e.g. top to bottom or left to right) when there is insufficient room for it to render completely. Default: `true` |
| `style` | `StyleOrFunction<TooltipRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `triggerRef` | `RefObject<Element \| null>` | The ref for the element which the tooltip positions itself with respect to. When used within a TooltipTrigger this is set automatically. It is only required when used standalone. |
| `UNSTABLE_portalContainer` | `Element` | The container element in which the overlay portal will be placed. This may have unknown behavior depending on where it is portalled to. Default: `document.body` |

### TooltipInfoButton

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
| `className` | `ClassNameOrFunction<ButtonRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `excludeFromTabOrder` | `boolean` | Whether to exclude the element from the sequential tab order. If true, the element will not be focusable via the keyboard by tabbing. This should be avoided except in rare scenarios where an alternative means of accessing the element or its functionality via the keyboard is available. |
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

### TooltipTrigger

| Prop | Type | Description |
| --- | --- | --- |
| `children` (required) | `React.ReactNode` | The element that shows the tooltip, and the tooltip. |
| `closeDelay` | `number` | The delay time for the tooltip to close. [See guidelines](https://spectrum.adobe.com/web/rsp/components/tooltip#behaviors). Default: `500` |
| `defaultOpen` | `boolean` | Whether the overlay is open by default (uncontrolled). |
| `delay` | `number` | The delay time for the tooltip to show up. [See guidelines](https://spectrum.adobe.com/web/rsp/components/tooltip#behaviors). Default: `0` |
| `isDisabled` | `boolean` | Whether the tooltip should be disabled, independent from the trigger. |
| `isOpen` | `boolean` | Whether the overlay is open by default (controlled). |
| `onOpenChange` | `(isOpen: boolean) => void` | Handler that is called when the overlay's open state changes. |
| `shouldCloseOnPress` | `boolean` | Whether the tooltip should close when the trigger is pressed. Default: `true` |
| `trigger` | `"focus" \| "hover"` | By default, opens for both focus and hover. Can be made to open only for focus. Default: `"hover"` |
