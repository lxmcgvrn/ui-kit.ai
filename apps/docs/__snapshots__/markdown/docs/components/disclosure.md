# Disclosure

`Disclosure` is a section of content that expands and collapses when a user presses its button.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/disclosure)
-   [React Aria](https://react-aria.adobe.com/Disclosure)

```tsx
import { Disclosure, DisclosureButton, DisclosurePanel } from "@ui-kit.ai/components";

<Disclosure defaultExpanded>
  <DisclosureButton>What&apos;s included?</DisclosureButton>
  <DisclosurePanel>
    <p>
      More than 40 React components: buttons, forms, menus, tables, dialogs,
      code blocks and a chat, in light and dark mode. Each one is documented,
      with examples to copy.
    </p>
  </DisclosurePanel>
</Disclosure>
```

## Examples

### DisclosureGroup

```tsx
import { Disclosure, DisclosureButton, DisclosureGroup, DisclosurePanel } from "@ui-kit.ai/components";

<DisclosureGroup className="max-w-sm" defaultExpandedKeys={["react"]}>
  <Disclosure id="react">
    <DisclosureButton>
      Which versions of React does it support?
    </DisclosureButton>
    <DisclosurePanel>
      React 19 and later. Components take their ref as an ordinary prop, with no
      forwardRef around them.
    </DisclosurePanel>
  </Disclosure>
  <Disclosure id="tailwind">
    <DisclosureButton>Do I need Tailwind CSS?</DisclosureButton>
    <DisclosurePanel>
      Yes, version 4. Each component is styled with its classes, and takes your
      own in className.
    </DisclosurePanel>
  </Disclosure>
  <Disclosure id="theme">
    <DisclosureButton>Can I change the colors?</DisclosureButton>
    <DisclosurePanel>
      Yes. They all come from the theme, as CSS variables with a value for light
      and one for dark.
    </DisclosurePanel>
  </Disclosure>
</DisclosureGroup>
```

### Several open at once

```tsx
import { Disclosure, DisclosureButton, DisclosureGroup, DisclosurePanel } from "@ui-kit.ai/components";

<DisclosureGroup
  allowsMultipleExpanded
  className="max-w-sm"
  defaultExpandedKeys={["react", "tailwind"]}
>
  <Disclosure id="react">
    <DisclosureButton>
      Which versions of React does it support?
    </DisclosureButton>
    <DisclosurePanel>
      React 19 and later. Components take their ref as an ordinary prop, with no
      forwardRef around them.
    </DisclosurePanel>
  </Disclosure>
  <Disclosure id="tailwind">
    <DisclosureButton>Do I need Tailwind CSS?</DisclosureButton>
    <DisclosurePanel>
      Yes, version 4. Each component is styled with its classes, and takes your
      own in className.
    </DisclosurePanel>
  </Disclosure>
  <Disclosure id="theme">
    <DisclosureButton>Can I change the colors?</DisclosureButton>
    <DisclosurePanel>
      Yes. They all come from the theme, as CSS variables with a value for light
      and one for dark.
    </DisclosurePanel>
  </Disclosure>
</DisclosureGroup>
```

### Show more

To open it with a button of your own, give the button `slot="trigger"`. The panel is indented to line up with a `DisclosureButton`, so change its side padding to fit, such as with `px-0`.

```tsx
import { Button, Disclosure, DisclosurePanel } from "@ui-kit.ai/components";

<Disclosure className="text-lo-contrast text-sm">
  {({ isExpanded }) => (
    <>
      <p>
        ui-kit.ai is a library of React components, built with React Aria,
        styled with Tailwind CSS and easy to restyle.
      </p>
      <DisclosurePanel className="px-0">
        <p className="pt-1">
          Every component works with a keyboard, a screen reader and a touch
          screen, in light mode and in dark mode.
        </p>
      </DisclosurePanel>
      <Button className="mt-2" slot="trigger" variant="secondary">
        {isExpanded ? "Show less" : "Show more"}
      </Button>
    </>
  )}
</Disclosure>
```

### Custom header

```tsx
import { IconMinus, IconPlus } from "@tabler/icons-react";
import { AnimatedIcon, Button, Card, CardHeader, CardTitle, Disclosure, DisclosurePanel } from "@ui-kit.ai/components";

<Card>
  <Disclosure defaultExpanded>
    {({ isExpanded }) => (
      <>
        <CardHeader>
          <CardTitle>What you need</CardTitle>
          <Button
            aria-label="What you need"
            isIcon
            slot="trigger"
            variant="tertiary"
          >
            <AnimatedIcon>
              {isExpanded ? <IconMinus /> : <IconPlus />}
            </AnimatedIcon>
          </Button>
        </CardHeader>
        <DisclosurePanel className="px-4">
          <p className="pb-2">
            React 19 or later, and Tailwind CSS 4. Add the theme to your
            stylesheet, and every component uses it.
          </p>
        </DisclosurePanel>
      </>
    )}
  </Disclosure>
</Card>
```

## Props

### Disclosure

| Prop | Type | Description |
| --- | --- | --- |
| `children` | `ChildrenOrFunction<DisclosureRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<DisclosureRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `defaultExpanded` | `boolean` | Whether the disclosure is expanded by default (uncontrolled). |
| `id` | `Key` | An id for the disclosure when used within a DisclosureGroup, matching the id used in `expandedKeys`. |
| `isDisabled` | `boolean` | Whether the disclosure is disabled. |
| `isExpanded` | `boolean` | Whether the disclosure is expanded (controlled). |
| `onExpandedChange` | `(isExpanded: boolean) => void` | Handler that is called when the disclosure's expanded state changes. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", DisclosureRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<DisclosureRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |

### DisclosurePanel

| Prop | Type | Description |
| --- | --- | --- |
| `children` (required) | `React.ReactNode` | The children of the component. |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `className` | `ClassNameOrFunction<DisclosurePanelRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `label` | `React.ReactNode` | The content to display as the label. |
| `labelElementType` | `React.ElementType` | The HTML element used to render the label, e.g. 'label', or 'span'. Default: `"label"` |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", DisclosurePanelRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `role` | `"group" \| "region"` | The accessibility role for the disclosure's panel. Default: `"group"` |
| `style` | `StyleOrFunction<DisclosurePanelRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |

### DisclosureButton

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
| `children` | `ChildrenOrFunction<ButtonRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<ButtonRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `excludeFromTabOrder` | `boolean` | Whether to exclude the element from the sequential tab order. If true, the element will not be focusable via the keyboard by tabbing. This should be avoided except in rare scenarios where an alternative means of accessing the element or its functionality via the keyboard is available. |
| `form` | `string` | The `<form>` element to associate the button with. The value of this attribute must be the id of a `<form>` in the same document. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button#form). |
| `formAction` | `string \| ((formData: FormData) => void \| Promise<void>)` | The URL that processes the information submitted by the button. Overrides the action attribute of the button's form owner. |
| `formEncType` | `string` | Indicates how to encode the form data that is submitted. |
| `formMethod` | `string` | Indicates the HTTP method used to submit the form. |
| `formNoValidate` | `boolean` | Indicates that the form is not to be validated when it is submitted. |
| `formTarget` | `string` | Overrides the target attribute of the button's form owner. |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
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
| `style` | `StyleOrFunction<ButtonRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `type` | `"button" \| "reset" \| "submit"` | The behavior of the button when used in an HTML form. Default: `"button"` |
| `value` | `string` | The value associated with the button's name when it's submitted with the form data. |

### DisclosureGroup

| Prop | Type | Description |
| --- | --- | --- |
| `allowsMultipleExpanded` | `boolean` | Whether multiple items can be expanded at the same time. |
| `children` | `ChildrenOrFunction<DisclosureGroupRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<DisclosureGroupRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `defaultExpandedKeys` | `Iterable<Key>` | The initial expanded keys in the group (uncontrolled). |
| `expandedKeys` | `Iterable<Key>` | The currently expanded keys in the group (controlled). |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `isDisabled` | `boolean` | Whether all items are disabled. |
| `onExpandedChange` | `(keys: Set<Key>) => any` | Handler that is called when items are expanded or collapsed. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", DisclosureGroupRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `style` | `StyleOrFunction<DisclosureGroupRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
