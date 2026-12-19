# Tooltip

`Tooltip` shows a short description of an element while a user hovers over it or has it focused.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/tooltip)
-   [React Aria](https://react-aria.adobe.com/Tooltip)

```tsx
import { Tooltip, TooltipInfoButton, TooltipTrigger } from "@ui-kit.ai/components";

<TooltipTrigger defaultOpen>
  <TooltipInfoButton />
  <Tooltip placement="top">This is the tooltip</Tooltip>
</TooltipTrigger>
```

## Examples

### Placement

```tsx
import { Button, Tooltip, TooltipTrigger } from "@ui-kit.ai/components";
import { LucideArrowUp, LucideArrowUpLeft, LucideArrowUpRight, LucideMoveDown, LucideMoveDownLeft, LucideMoveDownRight, LucideMoveLeft, LucideMoveRight } from "lucide-react";

<div className="grid grid-cols-3 gap-2">
  <TooltipTrigger>
    <Button isIcon variant="secondary">
      <LucideArrowUpLeft className="size-4" />
    </Button>
    <Tooltip placement="top left">top left</Tooltip>
  </TooltipTrigger>
  <TooltipTrigger>
    <Button isIcon variant="secondary">
      <LucideArrowUp className="size-4" />
    </Button>
    <Tooltip placement="top">top</Tooltip>
  </TooltipTrigger>
  <TooltipTrigger>
    <Button isIcon variant="secondary">
      <LucideArrowUpRight className="size-4" />
    </Button>
    <Tooltip placement="top right">top right</Tooltip>
  </TooltipTrigger>
  <TooltipTrigger>
    <Button isIcon variant="secondary">
      <LucideMoveLeft className="size-4" />
    </Button>
    <Tooltip placement="left">left</Tooltip>
  </TooltipTrigger>
  <div />
  <TooltipTrigger>
    <Button isIcon variant="secondary">
      <LucideMoveRight className="size-4" />
    </Button>
    <Tooltip placement="right">right</Tooltip>
  </TooltipTrigger>
  <TooltipTrigger>
    <Button isIcon variant="secondary">
      <LucideMoveDownLeft className="size-4" />
    </Button>
    <Tooltip placement="bottom left">bottom left</Tooltip>
  </TooltipTrigger>
  <TooltipTrigger>
    <Button isIcon variant="secondary">
      <LucideMoveDown className="size-4" />
    </Button>
    <Tooltip placement="bottom">bottom</Tooltip>
  </TooltipTrigger>
  <TooltipTrigger>
    <Button isIcon variant="secondary">
      <LucideMoveDownRight className="size-4" />
    </Button>
    <Tooltip placement="bottom right">bottom right</Tooltip>
  </TooltipTrigger>
</div>
```

### Trigger

```tsx
import { Button, Tooltip, TooltipTrigger } from "@ui-kit.ai/components";

<TooltipTrigger>
  <Button>Hover me</Button>
  <Tooltip>This is the tooltip</Tooltip>
</TooltipTrigger>
```

## Props

| Prop | Type | Description |
| --- | --- | --- |
| `children` (required) | `React.ReactNode` | The tooltip's content. |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `arrowBoundaryOffset` | `number` | The minimum distance the arrow's edge should be from the edge of the overlay element. Default: `0` |
| `className` | `ClassNameOrFunction<TooltipRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. Default: `"react-aria-Tooltip"` |
| `containerPadding` | `number` | The placement padding that should be applied between the element and its surrounding container. Default: `12` |
| `crossOffset` | `number` | The additional offset applied along the cross axis between the element and its anchor element. Default: `0` |
| `defaultOpen` | `boolean` | Whether the overlay is open by default (uncontrolled). |
| `isEntering` | `boolean` | Whether the tooltip is currently performing an entry animation. |
| `isExiting` | `boolean` | Whether the tooltip is currently performing an exit animation. |
| `isOpen` | `boolean` | Whether the element is rendered. |
| `offset` | `number` | The additional offset applied along the main axis between the element and its anchor element. Default: `0` |
| `onOpenChange` | `(isOpen: boolean) => void` | Handler that is called when the overlay's open state changes. |
| `placement` | `Placement` | The placement of the tooltip with respect to the trigger. Default: `"top"` |
| `render` | `DOMRenderFunction<"div", TooltipRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `shouldFlip` | `boolean` | Whether the element should flip its orientation (e.g. top to bottom or left to right) when there is insufficient room for it to render completely. Default: `true` |
| `style` | `StyleOrFunction<TooltipRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `triggerRef` | `RefObject<Element \| null>` | The ref for the element which the tooltip positions itself with respect to. When used within a TooltipTrigger this is set automatically. It is only required when used standalone. |
| `UNSTABLE_portalContainer` | `Element` | The container element in which the overlay portal will be placed. This may have unknown behavior depending on where it is portalled to. Default: `document.body` |

Also takes the standard props of its element.
