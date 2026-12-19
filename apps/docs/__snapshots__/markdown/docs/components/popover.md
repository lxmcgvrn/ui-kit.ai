# Popover

`Popover` is an overlay positioned next to the element that opens it, such as a [`Button`](https://ui-kit.ai/docs/components/button) or a field.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/popover)
-   [React Aria](https://react-aria.adobe.com/Popover)

```tsx
import { Button, DialogTrigger, Heading, Popover, PopoverDialog } from "@ui-kit.ai/components";

<DialogTrigger>
  <Button>Show popover</Button>
  <Popover defaultOpen showArrow>
    <PopoverDialog>
      <Heading className="mb-2 text-base" level={3} slot="title">
        Help
      </Heading>
      <p className="text-sm">
        For help accessing your account, please contact support.
      </p>
    </PopoverDialog>
  </Popover>
</DialogTrigger>
```

## Examples

### Placement

```tsx
import { Button, DialogTrigger, Heading, Popover, PopoverDialog } from "@ui-kit.ai/components";
import { LucideArrowUp, LucideArrowUpLeft, LucideArrowUpRight, LucideMoveDown, LucideMoveDownLeft, LucideMoveDownRight, LucideMoveLeft, LucideMoveRight } from "lucide-react";

<div className="grid grid-cols-3 gap-2">
  <DialogTrigger>
    <Button isIcon variant="secondary">
      <LucideArrowUpLeft className="size-4" />
    </Button>
    <Popover placement="top left">
      <PopoverDialog>
        <Heading className="mb-2 text-base" level={3} slot="title">
          Help
        </Heading>
        <p className="text-sm">
          For help accessing your account, please contact support.
        </p>
      </PopoverDialog>
    </Popover>
  </DialogTrigger>
  <DialogTrigger>
    <Button isIcon variant="secondary">
      <LucideArrowUp className="size-4" />
    </Button>
    <Popover placement="top">
      <PopoverDialog>
        <Heading className="mb-2 text-base" level={3} slot="title">
          Help
        </Heading>
        <p className="text-sm">
          For help accessing your account, please contact support.
        </p>
      </PopoverDialog>
    </Popover>
  </DialogTrigger>
  <DialogTrigger>
    <Button isIcon variant="secondary">
      <LucideArrowUpRight className="size-4" />
    </Button>
    <Popover placement="top right">
      <PopoverDialog>
        <Heading className="mb-2 text-base" level={3} slot="title">
          Help
        </Heading>
        <p className="text-sm">
          For help accessing your account, please contact support.
        </p>
      </PopoverDialog>
    </Popover>
  </DialogTrigger>
  <DialogTrigger>
    <Button isIcon variant="secondary">
      <LucideMoveLeft className="size-4" />
    </Button>
    <Popover placement="left">
      <PopoverDialog>
        <Heading className="mb-2 text-base" level={3} slot="title">
          Help
        </Heading>
        <p className="text-sm">
          For help accessing your account, please contact support.
        </p>
      </PopoverDialog>
    </Popover>
  </DialogTrigger>
  <div />
  <DialogTrigger>
    <Button isIcon variant="secondary">
      <LucideMoveRight className="size-4" />
    </Button>
    <Popover placement="right">
      <PopoverDialog>
        <Heading className="mb-2 text-base" level={3} slot="title">
          Help
        </Heading>
        <p className="text-sm">
          For help accessing your account, please contact support.
        </p>
      </PopoverDialog>
    </Popover>
  </DialogTrigger>
  <DialogTrigger>
    <Button isIcon variant="secondary">
      <LucideMoveDownLeft className="size-4" />
    </Button>
    <Popover placement="bottom left">
      <PopoverDialog>
        <Heading className="mb-2 text-base" level={3} slot="title">
          Help
        </Heading>
        <p className="text-sm">
          For help accessing your account, please contact support.
        </p>
      </PopoverDialog>
    </Popover>
  </DialogTrigger>
  <DialogTrigger>
    <Button isIcon variant="secondary">
      <LucideMoveDown className="size-4" />
    </Button>
    <Popover placement="bottom">
      <PopoverDialog>
        <Heading className="mb-2 text-base" level={3} slot="title">
          Help
        </Heading>
        <p className="text-sm">
          For help accessing your account, please contact support.
        </p>
      </PopoverDialog>
    </Popover>
  </DialogTrigger>
  <DialogTrigger>
    <Button isIcon variant="secondary">
      <LucideMoveDownRight className="size-4" />
    </Button>
    <Popover placement="bottom right">
      <PopoverDialog>
        <Heading className="mb-2 text-base" level={3} slot="title">
          Help
        </Heading>
        <p className="text-sm">
          For help accessing your account, please contact support.
        </p>
      </PopoverDialog>
    </Popover>
  </DialogTrigger>
</div>
```

## Props

| Prop | Type | Description |
| --- | --- | --- |
| `children` (required) | `React.ReactNode` | The popover's content. |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `arrowBoundaryOffset` | `number` | The minimum distance the arrow's edge should be from the edge of the overlay element. Default: `0` |
| `arrowRef` | `RefObject<Element \| null>` | A ref for the popover arrow element. |
| `boundaryElement` | `Element` | Element that that serves as the positioning boundary. Default: `document.body` |
| `className` | `ClassNameOrFunction<PopoverRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. Default: `"react-aria-Popover"` |
| `containerPadding` | `number` | The placement padding that should be applied between the element and its surrounding container. Default: `12` |
| `crossOffset` | `number` | The additional offset applied along the cross axis between the element and its anchor element. Default: `0` |
| `defaultOpen` | `boolean` | Whether the overlay is open by default (uncontrolled). |
| `getTargetRect` | `(target: Element) => DOMRectReadOnly \| null \| undefined` | Overrides the target element's bounding rectangle. Useful for positioning relative to a specific point such as the mouse cursor (e.g. context menus) or text selection. Default: `target.getBoundingClientRect()` |
| `isEntering` | `boolean` | Whether the popover is currently performing an entry animation. |
| `isExiting` | `boolean` | Whether the popover is currently performing an exit animation. |
| `isKeyboardDismissDisabled` | `boolean` | Whether pressing the escape key to close the popover should be disabled. Most popovers should not use this option. When set to true, an alternative way to close the popover with a keyboard must be provided. Default: `false` |
| `isNonModal` | `boolean` | Whether the popover is non-modal, i.e. elements outside the popover may be interacted with by assistive technologies. Most popovers should not use this option as it may negatively impact the screen reader experience. Only use with components such as combobox, which are designed to handle this situation carefully. |
| `isOpen` | `boolean` | Whether the overlay is open by default (controlled). |
| `maxHeight` | `number` | The maxHeight specified for the overlay element. By default, it will take all space up to the current viewport height. |
| `offset` | `number` | The additional offset applied along the main axis between the element and its anchor element. Default: `8` |
| `onBlurWithin` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the target element and all descendants lose focus. |
| `onFocusWithin` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the target element or a descendant receives focus. |
| `onFocusWithinChange` | `(isFocusWithin: boolean) => void` | Handler that is called when the the focus within state changes. |
| `onOpenChange` | `(isOpen: boolean) => void` | Handler that is called when the overlay's open state changes. |
| `placement` | `Placement` | The placement of the element with respect to its anchor element. Default: `"bottom"` |
| `render` | `DOMRenderFunction<"div", PopoverRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `restoreFocus` | `RefObject<FocusableElement \| null> \| ((details: { modality: Modality \| null; defaultTarget: FocusableElement \| null }) => FocusableElement \| null)` | Where focus goes when the popover closes. By default, focus returns to the element that was focused when the popover opened. Pass a ref or a function to choose another element, for example when that element was removed while the popover was open. A function receives the current interaction modality and the element focus is about to return to by default, or `null` if there is none. |
| `scrollRef` | `RefObject<Element \| null>` | A ref for the scrollable region within the overlay. Default: `overlayRef` |
| `shouldCloseOnInteractOutside` | `(element: Element) => boolean` | When user interacts with the argument element outside of the popover ref, return true if onClose should be called. This gives you a chance to filter out interaction with elements that should not dismiss the popover. By default, onClose will always be called on interaction outside the popover ref. |
| `shouldFlip` | `boolean` | Whether the element should flip its orientation (e.g. top to bottom or left to right) when there is insufficient room for it to render completely. Default: `true` |
| `shouldSkipAnimation` | `boolean` | Whether the popover should appear and disappear without an entry or exit animation. This is used by components such as PreviewTrigger to skip animations when quickly swapping between overlays. |
| `shouldUpdatePosition` | `boolean` | Whether the overlay should update its position automatically. Default: `true` |
| `showArrow` | `boolean` | Whether to show an arrow that points at the trigger. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<PopoverRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `trigger` | `string` | The name of the component that triggered the popover. This is reflected on the element as the `data-trigger` attribute, and can be used to provide specific styles for the popover depending on which element triggered it. |
| `triggerRef` | `RefObject<Element \| null>` | The ref for the element which the popover positions itself with respect to. When used within a trigger component such as DialogTrigger, MenuTrigger, Select, etc., this is set automatically. It is only required when used standalone. |
| `UNSTABLE_portalContainer` | `Element` | The container element in which the overlay portal will be placed. This may have unknown behavior depending on where it is portalled to. Default: `document.body` |

Also takes the [attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes) and events that every element does.

### PopoverDialog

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

Also takes the [attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes) and events that every element does.
