# DropZone

`DropZone` takes the files a user drops or pastes into it, or chooses with a [`FileTrigger`](https://ui-kit.ai/docs/components/file-trigger) inside it.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/drop-zone)
-   [React Aria](https://react-aria.adobe.com/DropZone)

```tsx
import { IconUpload } from "@tabler/icons-react";
import { Button, DropZone, DropZoneLabel, FileTrigger } from "@ui-kit.ai/components";

<DropZone>
  <IconUpload />
  <DropZoneLabel>Drop a file here, or browse for one</DropZoneLabel>
  <FileTrigger>
    <Button variant="secondary">Browse</Button>
  </FileTrigger>
</DropZone>
```

## Examples

### Dropped files

```tsx
import { DropZone, DropZoneLabel } from "@ui-kit.ai/components";
import { useState } from "react";

export default function DropZoneOnDrop() {
  const [names, setNames] = useState<string[]>([]);

  return (
    <DropZone
      onDrop={({ items }) =>
        setNames(
          items.filter((item) => item.kind === "file").map(({ name }) => name),
        )
      }
    >
      <DropZoneLabel>Drop files here</DropZoneLabel>
      <p>{names.join(", ") || "No files yet"}</p>
    </DropZone>
  );
}
```

### Accepted files

```tsx
import { IconUpload } from "@tabler/icons-react";
import { DropZone, DropZoneLabel } from "@ui-kit.ai/components";

<DropZone
  getDropOperation={(types) => (types.has("image/png") ? "copy" : "cancel")}
>
  <IconUpload />
  <DropZoneLabel>Drop a PNG here</DropZoneLabel>
</DropZone>
```

### Disabled

```tsx
import { IconUpload } from "@tabler/icons-react";
import { DropZone, DropZoneLabel } from "@ui-kit.ai/components";

<DropZone isDisabled>
  <IconUpload />
  <DropZoneLabel>Drop a file here</DropZoneLabel>
</DropZone>
```

## Props

### DropZone

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `children` | `ChildrenOrFunction<DropZoneRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<DropZoneRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `getDropOperation` | `(types: DragTypes, allowedOperations: DropOperation[]) => DropOperation` | A function returning the drop operation to be performed when items matching the given types are dropped on the drop target. |
| `isDisabled` | `boolean` | Whether the drop target is disabled. If true, the drop target will not accept any drops. |
| `onDrop` | `(e: DropEvent) => void` | Handler that is called when a valid drag is dropped on the drop target. |
| `onDropActivate` | `(e: DropActivateEvent) => void` | Handler that is called after a valid drag is held over the drop target for a period of time. This typically opens the item so that the user can drop within it. |
| `onDropEnter` | `(e: DropEnterEvent) => void` | Handler that is called when a valid drag enters the drop target. |
| `onDropExit` | `(e: DropExitEvent) => void` | Handler that is called when a valid drag exits the drop target. |
| `onDropMove` | `(e: DropMoveEvent) => void` | Handler that is called when a valid drag is moved within the drop target. |
| `onHoverChange` | `(isHovering: boolean) => void` | Handler that is called when the hover state changes. |
| `onHoverEnd` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction ends. |
| `onHoverStart` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction starts. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", DropZoneRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<DropZoneRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |

### DropZoneLabel

Takes any prop common to [all elements](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes), such as `role` or `onClick`, and these of its own:

| Prop | Type | Description |
| --- | --- | --- |
| `elementType` | `string` |  |
| `ref` | `React.ForwardedRef<HTMLElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<any, any>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
