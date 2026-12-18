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
import { ArrowUpIcon, ArrowUpLeftIcon, ArrowUpRightIcon, MoveDownIcon, MoveDownLeftIcon, MoveDownRightIcon, MoveLeftIcon, MoveRightIcon } from "lucide-react";

<div className="grid grid-cols-3 gap-2">
  <DialogTrigger>
    <Button isIcon variant="secondary">
      <ArrowUpLeftIcon className="h-4 w-4" />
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
      <ArrowUpIcon className="h-4 w-4" />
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
      <ArrowUpRightIcon className="h-4 w-4" />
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
      <MoveLeftIcon className="h-4 w-4" />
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
      <MoveRightIcon className="h-4 w-4" />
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
      <MoveDownLeftIcon className="h-4 w-4" />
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
      <MoveDownIcon className="h-4 w-4" />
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
      <MoveDownRightIcon className="h-4 w-4" />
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

`children`

```ts
React.ReactNode
```

Required

The popover's content.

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

`arrowBoundaryOffset`

```ts
number
```

Default: `0`

The minimum distance the arrow's edge should be from the edge of the overlay element.

`boundaryElement`

```ts
Element
```

Default: `document.body`

Element that that serves as the positioning boundary.

`className`

```ts
| string
| ((
    values: PopoverRenderProps & {
      defaultClassName: string | undefined
    },
  ) => string)
```

The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state.

`containerPadding`

```ts
number
```

Default: `12`

The placement padding that should be applied between the element and its surrounding container.

`crossOffset`

```ts
number
```

Default: `0`

The additional offset applied along the cross axis between the element and its anchor element.

`defaultOpen`

```ts
boolean
```

Whether the overlay is open by default (uncontrolled).

`isEntering`

```ts
boolean
```

Whether the popover is currently performing an entry animation.

`isExiting`

```ts
boolean
```

Whether the popover is currently performing an exit animation.

`isKeyboardDismissDisabled`

```ts
boolean
```

Default: `false`

Whether pressing the escape key to close the popover should be disabled.

Most popovers should not use this option. When set to true, an alternative way to close the popover with a keyboard must be provided.

`isNonModal`

```ts
boolean
```

Whether the popover is non-modal, i.e. elements outside the popover may be interacted with by assistive technologies.

Most popovers should not use this option as it may negatively impact the screen reader experience. Only use with components such as combobox, which are designed to handle this situation carefully.

`isOpen`

```ts
boolean
```

Whether the overlay is open by default (controlled).

`maxHeight`

```ts
number
```

The maxHeight specified for the overlay element. By default, it will take all space up to the current viewport height.

`offset`

```ts
number
```

Default: `8`

The additional offset applied along the main axis between the element and its anchor element.

`onOpenChange`

```ts
(isOpen: boolean) => void
```

Handler that is called when the overlay's open state changes.

`placement`

```ts
Placement
```

Default: `"bottom"`

The placement of the element with respect to its anchor element.

`scrollRef`

```ts
RefObject<Element | null>
```

Default: `overlayRef`

A ref for the scrollable region within the overlay.

`shouldCloseOnInteractOutside`

```ts
(element: Element) => boolean
```

When user interacts with the argument element outside of the popover ref, return true if onClose should be called. This gives you a chance to filter out interaction with elements that should not dismiss the popover. By default, onClose will always be called on interaction outside the popover ref.

`shouldFlip`

```ts
boolean
```

Default: `true`

Whether the element should flip its orientation (e.g. top to bottom or left to right) when there is insufficient room for it to render completely.

`shouldUpdatePosition`

```ts
boolean
```

Default: `true`

Whether the overlay should update its position automatically.

`showArrow`

```ts
boolean
```

Whether to show an arrow that points at the trigger.

`slot`

```ts
string | null
```

A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent.

`style`

```ts
| React.CSSProperties
| ((
    values: PopoverRenderProps & {
      defaultStyle: React.CSSProperties
    },
  ) => React.CSSProperties | undefined)
```

The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state.

`trigger`

```ts
string
```

The name of the component that triggered the popover. This is reflected on the element as the `data-trigger` attribute, and can be used to provide specific styles for the popover depending on which element triggered it.

`triggerRef`

```ts
RefObject<Element | null>
```

The ref for the element which the popover positions itself with respect to.

When used within a trigger component such as DialogTrigger, MenuTrigger, Select, etc., this is set automatically. It is only required when used standalone.

`UNSTABLE_portalContainer`

```ts
Element
```

Default: `document.body`

The container element in which the overlay portal will be placed. This may have unknown behavior depending on where it is portalled to.
