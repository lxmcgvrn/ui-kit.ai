# Dialog

`Dialog` shows content in an overlay above the rest of the page, such as a form or a question.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/dialog)
-   [React Aria](https://react-aria.adobe.com/Modal)

```tsx
import { Button, Dialog, DialogCloseButton, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@ui-kit.ai/components";

<Dialog>
  <DialogHeader>
    <DialogTitle>Delete account</DialogTitle>
    <DialogCloseButton />
  </DialogHeader>
  <DialogContent>
    <p>
      <b>This action cannot be undone.</b> All of your account data will be
      permanently deleted.
    </p>
  </DialogContent>
  <DialogFooter>
    <Button className="ml-auto" slot="close" variant="secondary">
      Cancel
    </Button>
    <Button className="error" onPress={() => alert("Confirmed")} type="submit">
      Confirm
    </Button>
  </DialogFooter>
</Dialog>
```

## Examples

### Modal

```tsx
import { Button, Dialog, DialogCloseButton, DialogContent, DialogFooter, DialogHeader, DialogModal, DialogModalOverlay, DialogTitle, DialogTrigger } from "@ui-kit.ai/components";

<DialogTrigger>
  <Button className="error">Delete account</Button>
  <DialogModalOverlay>
    <DialogModal>
      <Dialog>
        <DialogHeader>
          <DialogTitle>Delete account</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogContent>
          <p>
            <b>This action cannot be undone.</b> All of your account data will
            be permanently deleted.
          </p>
        </DialogContent>
        <DialogFooter>
          <Button className="ml-auto" slot="close" variant="secondary">
            Cancel
          </Button>
          <Button
            className="error"
            onPress={() => alert("Confirmed")}
            type="submit"
          >
            Confirm
          </Button>
        </DialogFooter>
      </Dialog>
    </DialogModal>
  </DialogModalOverlay>
</DialogTrigger>
```

### Width: \`lg\`

```tsx
import { Button, Dialog, DialogCloseButton, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@ui-kit.ai/components";

<Dialog width="lg">
  <DialogHeader>
    <DialogTitle>Delete account</DialogTitle>
    <DialogCloseButton />
  </DialogHeader>
  <DialogContent>
    <p>
      <b>This action cannot be undone.</b> All of your account data will be
      permanently deleted.
    </p>
  </DialogContent>
  <DialogFooter>
    <Button className="ml-auto" slot="close" variant="secondary">
      Cancel
    </Button>
    <Button className="error" onPress={() => alert("Confirmed")} type="submit">
      Confirm
    </Button>
  </DialogFooter>
</Dialog>
```

### Width: \`md\`

```tsx
import { Button, Dialog, DialogCloseButton, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@ui-kit.ai/components";

<Dialog width="md">
  <DialogHeader>
    <DialogTitle>Delete account</DialogTitle>
    <DialogCloseButton />
  </DialogHeader>
  <DialogContent>
    <p>
      <b>This action cannot be undone.</b> All of your account data will be
      permanently deleted.
    </p>
  </DialogContent>
  <DialogFooter>
    <Button className="ml-auto" slot="close" variant="secondary">
      Cancel
    </Button>
    <Button className="error" onPress={() => alert("Confirmed")} type="submit">
      Confirm
    </Button>
  </DialogFooter>
</Dialog>
```

### Width: \`sm\`

```tsx
import { Button, Dialog, DialogCloseButton, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@ui-kit.ai/components";

<Dialog width="sm">
  <DialogHeader>
    <DialogTitle>Delete account</DialogTitle>
    <DialogCloseButton />
  </DialogHeader>
  <DialogContent>
    <p>
      <b>This action cannot be undone.</b> All of your account data will be
      permanently deleted.
    </p>
  </DialogContent>
  <DialogFooter>
    <Button className="ml-auto" slot="close" variant="secondary">
      Cancel
    </Button>
    <Button className="error" onPress={() => alert("Confirmed")} type="submit">
      Confirm
    </Button>
  </DialogFooter>
</Dialog>
```

### With long content

```tsx
import { Button, Dialog, DialogCloseButton, DialogContent, DialogFooter, DialogHeader, DialogModal, DialogModalOverlay, DialogTitle, DialogTrigger } from "@ui-kit.ai/components";

<DialogTrigger>
  <Button className="error">Delete account</Button>
  <DialogModalOverlay>
    <DialogModal>
      <Dialog>
        <DialogHeader>
          <DialogTitle>Delete account</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogContent>
          <p className="mb-2">
            Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque
            faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi
            pretium tellus duis convallis. Tempus leo eu aenean sed diam urna
            tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas.
            Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut
            hendrerit semper vel class aptent taciti sociosqu. Ad litora
            torquent per conubia nostra inceptos himenaeos.
          </p>
          <p className="mb-2">
            Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque
            faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi
            pretium tellus duis convallis. Tempus leo eu aenean sed diam urna
            tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas.
            Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut
            hendrerit semper vel class aptent taciti sociosqu. Ad litora
            torquent per conubia nostra inceptos himenaeos.
          </p>
          <p className="mb-2">
            Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque
            faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi
            pretium tellus duis convallis. Tempus leo eu aenean sed diam urna
            tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas.
            Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut
            hendrerit semper vel class aptent taciti sociosqu. Ad litora
            torquent per conubia nostra inceptos himenaeos.
          </p>
        </DialogContent>
        <DialogFooter>
          <Button className="ml-auto" slot="close" variant="secondary">
            Cancel
          </Button>
          <Button
            className="error"
            onPress={() => alert("Confirmed")}
            type="submit"
          >
            Confirm
          </Button>
        </DialogFooter>
      </Dialog>
    </DialogModal>
  </DialogModalOverlay>
</DialogTrigger>
```

## Props

| Prop | Type | Description |
| --- | --- | --- |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `children` | `React.ReactNode \| ((opts: DialogRenderProps) => React.ReactNode)` | Children of the dialog. A function may be provided to access a function to close the dialog. |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. Default: `"react-aria-Dialog"` |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `isEntering` | `boolean` | Whether the dialog is currently performing an entry animation. Focus is not moved into the dialog until the animation completes, since moving the screen reader cursor may cause scrolling that interrupts the animation. |
| `render` | `DOMRenderFunction<"section", undefined>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `role` | `"dialog" \| "alertdialog"` | The accessibility role for the dialog. Default: `"dialog"` |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `React.CSSProperties` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. |
| `width` | `"lg" \| "md" \| "sm"` | How wide the dialog is on larger screens. On small screens, it fills the width. Default: `"sm"` |

Also takes the [attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes) and events that every element does.

### DialogCloseButton

| Prop | Type | Description |
| --- | --- | --- |
| `aria-controls` | `string` | Identifies the element (or elements) whose contents or presence are controlled by the current element. |
| `aria-current` | `boolean \| "true" \| "false" \| "page" \| "step" \| "location" \| "date" \| "time"` | Indicates whether this element represents the current item within a container or set of related elements. |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-disabled` | `boolean \| "true" \| "false"` | Indicates whether the element is disabled to users of assistive technology. |
| `aria-expanded` | `boolean \| "true" \| "false"` | Indicates whether the element, or another grouping element it controls, is currently expanded or collapsed. |
| `aria-haspopup` | `boolean \| "true" \| "false" \| "menu" \| "listbox" \| "tree" \| "grid" \| "dialog"` | Indicates the availability and type of interactive popup element, such as menu or dialog, that can be triggered by an element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `aria-pressed` | `boolean \| "true" \| "false" \| "mixed"` | Indicates the current "pressed" state of toggle buttons. |
| `autoFocus` | `boolean` | Whether the element should receive focus on render. |
| `children` | `ChildrenOrFunction<ButtonRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<ButtonRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. Default: `"react-aria-Button"` |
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
| `isIcon` | `boolean` | Whether the button is a square that holds only an icon. Give it an `aria-label`, as it has no text to name it. |
| `isPending` | `boolean` | Whether the button is in a pending state. This disables press and hover events while retaining focusability, and announces the pending state to screen readers. |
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
| `value` | `string` | The value associated with the button's name when it's submitted with the form data. |

Also takes the [attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes) and events that every element does.

### DialogContent

Takes the standard props of its [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div) element.

### DialogFooter

Takes the standard props of its [`<footer>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/footer) element.

### DialogHeader

Takes the standard props of its [`<header>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/header) element.

### DialogTitle

| Prop | Type | Description |
| --- | --- | --- |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. Default: `"react-aria-Heading"` |
| `render` | `DOMRenderFunction<"h1", undefined>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |

Also takes the standard props of its [heading](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements) element.

### DialogTrigger

| Prop | Type | Description |
| --- | --- | --- |
| `children` (required) | `React.ReactNode` | The element that opens the dialog, and the dialog. |
| `defaultOpen` | `boolean` | Whether the overlay is open by default (uncontrolled). |
| `isOpen` | `boolean` | Whether the overlay is open by default (controlled). |
| `onOpenChange` | `(isOpen: boolean) => void` | Handler that is called when the overlay's open state changes. |

### DialogModal

| Prop | Type | Description |
| --- | --- | --- |
| `children` | `ChildrenOrFunction<ModalRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<ModalRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. Default: `"react-aria-ModalOverlay"` |
| `defaultOpen` | `boolean` | Whether the overlay is open by default (uncontrolled). |
| `isDismissable` | `boolean` | Whether to close the modal when the user interacts outside it. Default: `true` |
| `isEntering` | `boolean` | Whether the modal is currently performing an entry animation. |
| `isExiting` | `boolean` | Whether the modal is currently performing an exit animation. |
| `isKeyboardDismissDisabled` | `boolean` | Whether pressing the escape key to close the modal should be disabled. Default: `false` |
| `isOpen` | `boolean` | Whether the overlay is open by default (controlled). |
| `onEnter` | `(element: HTMLElement) => void \| Promise<void>` | Callback when the modal starts entering. Return a promise to indicate when the entry animation has completed. |
| `onExit` | `(element: HTMLElement) => void \| Promise<void>` | Callback when the modal starts exiting. Return a promise to indicate when the exit animation has completed. |
| `onOpenChange` | `(isOpen: boolean) => void` | Handler that is called when the overlay's open state changes. |
| `render` | `DOMRenderFunction<"div", ModalRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `restoreFocus` | `RefObject<FocusableElement \| null> \| ((details: { modality: Modality \| null; defaultTarget: FocusableElement \| null }) => FocusableElement \| null)` | Where focus goes when the modal closes. By default, focus returns to the element that was focused when the modal opened. Pass a ref or a function to choose another element, for example when that element was removed while the modal was open. A function receives the current interaction modality and the element focus is about to return to by default, or `null` if there is none. |
| `shouldCloseOnInteractOutside` | `(element: Element) => boolean` | When user interacts with the argument element outside of the overlay ref, return true if onClose should be called. This gives you a chance to filter out interaction with elements that should not dismiss the overlay. By default, onClose will always be called on interaction outside the overlay ref. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<ModalRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `UNSTABLE_deferUntilEntered` | `boolean` | Whether to wait until the entry animation completes before hiding content outside the modal and moving focus into it. |
| `UNSTABLE_overrideFocus` | `boolean` | Whether to override the `focus()` method so it does not scroll the page. This is temporary and will be removed after fully testing all overlays. |
| `UNSTABLE_portalContainer` | `Element` | The container element in which the overlay portal will be placed. This may have unknown behavior depending on where it is portalled to. Default: `document.body` |

Also takes the [attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes) and events that every element does.

### DialogModalOverlay

| Prop | Type | Description |
| --- | --- | --- |
| `children` | `ChildrenOrFunction<ModalRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `defaultOpen` | `boolean` | Whether the overlay is open by default (uncontrolled). |
| `isDismissable` | `boolean` | Whether to close the modal when the user interacts outside it. Default: `true` |
| `isEntering` | `boolean` | Whether the modal is currently performing an entry animation. |
| `isExiting` | `boolean` | Whether the modal is currently performing an exit animation. |
| `isKeyboardDismissDisabled` | `boolean` | Whether pressing the escape key to close the modal should be disabled. Default: `false` |
| `isOpen` | `boolean` | Whether the overlay is open by default (controlled). |
| `onEnter` | `(element: HTMLElement) => void \| Promise<void>` | Callback when the modal starts entering. Return a promise to indicate when the entry animation has completed. |
| `onExit` | `(element: HTMLElement) => void \| Promise<void>` | Callback when the modal starts exiting. Return a promise to indicate when the exit animation has completed. |
| `onOpenChange` | `(isOpen: boolean) => void` | Handler that is called when the overlay's open state changes. |
| `render` | `DOMRenderFunction<"div", ModalRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `restoreFocus` | `RefObject<FocusableElement \| null> \| ((details: { modality: Modality \| null; defaultTarget: FocusableElement \| null }) => FocusableElement \| null)` | Where focus goes when the modal closes. By default, focus returns to the element that was focused when the modal opened. Pass a ref or a function to choose another element, for example when that element was removed while the modal was open. A function receives the current interaction modality and the element focus is about to return to by default, or `null` if there is none. |
| `shouldCloseOnInteractOutside` | `(element: Element) => boolean` | When user interacts with the argument element outside of the overlay ref, return true if onClose should be called. This gives you a chance to filter out interaction with elements that should not dismiss the overlay. By default, onClose will always be called on interaction outside the overlay ref. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<ModalRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `UNSTABLE_deferUntilEntered` | `boolean` | Whether to wait until the entry animation completes before hiding content outside the modal and moving focus into it. |
| `UNSTABLE_overrideFocus` | `boolean` | Whether to override the `focus()` method so it does not scroll the page. This is temporary and will be removed after fully testing all overlays. |
| `UNSTABLE_portalContainer` | `Element` | The container element in which the overlay portal will be placed. This may have unknown behavior depending on where it is portalled to. Default: `document.body` |

Also takes the [attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes) and events that every element does.
