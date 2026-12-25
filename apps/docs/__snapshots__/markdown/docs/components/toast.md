# Toast

`Toast` shows a brief message above the page, such as the result of something a user just did.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/toast)
-   [React Aria](https://react-aria.adobe.com/Toast)

```tsx
import { Button, Toast, ToastCloseButton, ToastContent, ToastDescription, ToastQueue, ToastRegion, ToastTitle } from "@ui-kit.ai/components";

const toastQueue = new ToastQueue<{ description: string; title: string }>();

<Button
  onPress={() =>
    toastQueue.add(
      {
        description: "Find it in your downloads.",
        title: "Export ready",
      },
      { timeout: 5000 },
    )
  }
>
  Export
</Button>
<ToastRegion queue={toastQueue}>
  {({ toast }) => (
    <Toast toast={toast}>
      <ToastContent>
        <ToastTitle>{toast.content.title}</ToastTitle>
        <ToastDescription>{toast.content.description}</ToastDescription>
      </ToastContent>
      <ToastCloseButton />
    </Toast>
  )}
</ToastRegion>
```

## Usage guidelines

Put one `ToastRegion` at the root of your app, and share its `ToastQueue` with all of your code.

## Examples

### Intent

```tsx
import { Button, Toast, ToastCloseButton, ToastContent, ToastQueue, ToastRegion, ToastTitle } from "@ui-kit.ai/components";

const toastQueue = new ToastQueue<{
  intent: "error" | "success";
  title: string;
}>();

<Button
  onPress={() =>
    toastQueue.add(
      { intent: "success", title: "Changes saved" },
      { timeout: 5000 },
    )
  }
  variant="secondary"
>
  Succeed
</Button>
<Button
  onPress={() =>
    toastQueue.add(
      { intent: "error", title: "Couldn’t save changes" },
      { timeout: 5000 },
    )
  }
  variant="secondary"
>
  Fail
</Button>

<ToastRegion queue={toastQueue}>
  {({ toast }) => (
    <Toast intent={toast.content.intent} toast={toast}>
      <ToastContent>
        <ToastTitle>{toast.content.title}</ToastTitle>
      </ToastContent>
      <ToastCloseButton />
    </Toast>
  )}
</ToastRegion>
```

### With an action

Leave out the `timeout` when a toast has an action, so that nobody has to hurry to reach it.

```tsx
import { Button, Toast, ToastCloseButton, ToastContent, ToastQueue, ToastRegion, ToastTitle } from "@ui-kit.ai/components";
import { useState } from "react";

const toastQueue = new ToastQueue<{ onUndo: () => void; title: string }>();

export default function ToastWithAction() {
  const [isArchived, setIsArchived] = useState(false);

  const onPress = () => {
    setIsArchived(true);
    toastQueue.add({
      onUndo: () => setIsArchived(false),
      title: "Project archived",
    });
  };

  return (
    <>
      <Button isDisabled={isArchived} onPress={onPress}>
        Archive project
      </Button>
      <ToastRegion queue={toastQueue}>
        {({ toast }) => (
          <Toast toast={toast}>
            <ToastContent>
              <ToastTitle>{toast.content.title}</ToastTitle>
            </ToastContent>
            <Button
              onPress={() => {
                toast.content.onUndo();
                toastQueue.close(toast.key);
              }}
              variant="secondary"
            >
              Undo
            </Button>
            <ToastCloseButton />
          </Toast>
        )}
      </ToastRegion>
    </>
  );
}
```

## Props

### Toast

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `toast` (required) | `QueuedToast<T>` | The toast object. |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `children` | `ChildrenOrFunction<ToastRenderProps<T>>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<ToastRenderProps<T>>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `intent` | `Intent` | The [intent](https://ui-kit.ai/docs/getting-started/theme#intent-api) to express, which restyles the element in its semantic color. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", ToastRenderProps<T>>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `style` | `StyleOrFunction<ToastRenderProps<T>>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |

### ToastRegion

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `children` (required) | `React.ReactNode \| ((renderProps: { toast: QueuedToast<T> }) => React.ReactElement<unknown, string \| React.JSXElementConstructor<any>>)` | A function to render each toast, or children containing a `<ToastList>`. |
| `queue` (required) | `ToastQueue<T>` | The queue of toasts to display. |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | An accessibility label for the toast region. Default: `"Notifications"` |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `className` | `ClassNameOrFunction<ToastRegionRenderProps<T>>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", ToastRegionRenderProps<T>>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `style` | `StyleOrFunction<ToastRegionRenderProps<T>>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |

### ToastContent

Takes any prop of [the `<div>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div), such as `role` or `onClick`, and these of its own:

| Prop | Type | Description |
| --- | --- | --- |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", undefined>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |

### ToastTitle

Takes any prop common to [all elements](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes), such as `role` or `onClick`, and these of its own:

| Prop | Type | Description |
| --- | --- | --- |
| `elementType` | `string` |  |
| `ref` | `React.ForwardedRef<HTMLElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<any, any>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |

### ToastDescription

Takes any prop common to [all elements](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes), such as `role` or `onClick`, and these of its own:

| Prop | Type | Description |
| --- | --- | --- |
| `elementType` | `string` |  |
| `ref` | `React.ForwardedRef<HTMLElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<any, any>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |

### ToastCloseButton

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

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
| `slotLeft` | `React.JSX.Element` | A decorative element, such as an icon, before the content, with less padding on that side. |
| `slotRight` | `React.JSX.Element` | A decorative element, such as an icon, after the content, with less padding on that side. |
| `style` | `StyleOrFunction<ButtonRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `value` | `string` | The value associated with the button's name when it's submitted with the form data. |
