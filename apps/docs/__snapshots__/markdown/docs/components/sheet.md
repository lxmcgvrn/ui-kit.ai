# Sheet

`Sheet` slides over the page from an edge of the screen, and closes when a user swipes it away.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/sheet)
-   [React Aria](https://react-aria.adobe.com/Sheet)

```tsx
import { Button, DialogCloseButton, DialogContent, DialogHeader, DialogTitle, Sheet, SheetDialog, SheetTrigger } from "@ui-kit.ai/components";

<SheetTrigger>
  <Button>What’s new</Button>
  <Sheet>
    <SheetDialog>
      <DialogHeader>
        <DialogTitle>What’s new</DialogTitle>
        <DialogCloseButton />
      </DialogHeader>
      <DialogContent>
        Sheets slide in from an edge of the screen. Swipe down, press Escape or
        click outside to close one.
      </DialogContent>
    </SheetDialog>
  </Sheet>
</SheetTrigger>
```

## Examples

### Position

```tsx
import { Button, DialogCloseButton, DialogContent, DialogHeader, DialogTitle, Sheet, SheetDialog, SheetTrigger } from "@ui-kit.ai/components";

const POSITIONS = ["start", "end", "top", "center"] as const;

{POSITIONS.map((position) => (
  <SheetTrigger key={position}>
    <Button className="capitalize" variant="secondary">
      {position}
    </Button>
    <Sheet position={position}>
      <SheetDialog>
        <DialogHeader>
          <DialogTitle className="capitalize">{position}</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogContent>Swipe this sheet away to close it.</DialogContent>
      </SheetDialog>
    </Sheet>
  </SheetTrigger>
))}
```

### Snap points

The sheet opens at its first snap point. A user swipes it up to its full height, or down to close it.

```tsx
import { Button, DialogCloseButton, DialogContent, DialogHeader, DialogTitle, Sheet, SheetDialog, SheetTrigger } from "@ui-kit.ai/components";

const RELEASES = [
  "Sheets that slide in from the edge of the screen",
  "Toasts, for the result of what a user just did",
  "Steps, for a process with more than one page",
  "Trees, with rows that fold away and drag",
  "Lists that reorder with a drag or the keyboard",
  "Calendars, for one date or a range of them",
  "Sliders, for a number between two others",
  "Switches, for a setting that takes effect at once",
];

<SheetTrigger>
  <Button>What’s new</Button>
  <Sheet snapPoints={["50%"]}>
    <SheetDialog>
      <DialogHeader>
        <DialogTitle>What’s new</DialogTitle>
        <DialogCloseButton />
      </DialogHeader>
      <DialogContent>
        <ul className="grid gap-2">
          {RELEASES.map((release) => (
            <li key={release}>{release}</li>
          ))}
        </ul>
      </DialogContent>
    </SheetDialog>
  </Sheet>
</SheetTrigger>
```

### Prevent dismissal

```tsx
import { Button, DialogContent, DialogFooter, DialogHeader, DialogTitle, Sheet, SheetDialog, SheetTrigger } from "@ui-kit.ai/components";

<SheetTrigger>
  <Button>Delete project</Button>
  <Sheet preventDismissal>
    <SheetDialog role="alertdialog">
      <DialogHeader>
        <DialogTitle>Delete this project?</DialogTitle>
      </DialogHeader>
      <DialogContent>
        Its pages and files are deleted too, and you can’t get them back.
      </DialogContent>
      <DialogFooter className="justify-end">
        <Button slot="close" variant="secondary">
          Cancel
        </Button>
        <Button intent="error" slot="close">
          Delete
        </Button>
      </DialogFooter>
    </SheetDialog>
  </Sheet>
</SheetTrigger>
```

## Props

### Sheet

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `children` | `ChildrenOrFunction<SheetRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<SheetRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `defaultOpen` | `boolean` | Whether the overlay is open by default (uncontrolled). |
| `isOpen` | `boolean` | Whether the overlay is open by default (controlled). |
| `onOpenChange` | `(isOpen: boolean) => void` | Handler that is called when the overlay's open state changes. |
| `position` | `"bottom" \| "center" \| "end" \| "left" \| "right" \| "start" \| "top"` | The placement of the sheet on the screen. `start` and `end` are mirrored in right-to-left locales. Default: `"bottom"` |
| `preventDismissal` | `boolean` | Whether to prevent the user from closing the sheet by swiping, pressing Escape, or interacting outside it. Default: `false` |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", SheetRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `restoreFocus` | `RefObject<FocusableElement \| null> \| ((details: { modality: Modality \| null; defaultTarget: FocusableElement \| null }) => FocusableElement \| null)` | Where focus goes when the modal closes. By default, focus returns to the element that was focused when the modal opened. Pass a ref or a function to choose another element, for example when that element was removed while the modal was open. A function receives the current interaction modality and the element focus is about to return to by default, or `null` if there is none. |
| `shouldCloseOnInteractOutside` | `(element: Element) => boolean` | When user interacts with the argument element outside of the overlay ref, return true if onClose should be called. This gives you a chance to filter out interaction with elements that should not dismiss the overlay. By default, onClose will always be called on interaction outside the overlay ref. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `snapPoints` | `(string \| number)[]` | Snap points the sheet will stop at, expressed as the amount of the sheet that is visible. Numbers are pixels, and percentages are relative to the size of the sheet. Sheets initially open to the first snap point. |
| `style` | `StyleOrFunction<SheetRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `swipeDirection` | `"bottom" \| "end" \| "horizontal" \| "left" \| "right" \| "start" \| "top" \| "vertical"` | The direction the sheet can be swiped. `start` and `end` are mirrored in right-to-left locales. Defaults to the same direction as `position`. |
| `UNSTABLE_deferUntilEntered` | `boolean` | Whether to wait until the entry animation completes before hiding content outside the modal and moving focus into it. |
| `UNSTABLE_overrideFocus` | `boolean` | Whether to override the `focus()` method so it does not scroll the page. This is temporary and will be removed after fully testing all overlays. |
| `UNSTABLE_portalContainer` | `Element` | The container element in which the overlay portal will be placed. This may have unknown behavior depending on where it is portalled to. Default: `document.body` |

### SheetDialog

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `children` | `React.ReactNode \| ((opts: DialogRenderProps) => React.ReactNode)` | Children of the dialog. A function may be provided to access a function to close the dialog. |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"section", undefined>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `role` | `"alertdialog" \| "dialog"` | The accessibility role for the dialog. Default: `"dialog"` |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `React.CSSProperties` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. |

### SheetTrigger

| Prop | Type | Description |
| --- | --- | --- |
| `children` (required) | `React.ReactNode` |  |
| `defaultOpen` | `boolean` | Whether the overlay is open by default (uncontrolled). |
| `isOpen` | `boolean` | Whether the overlay is open by default (controlled). |
| `onOpenChange` | `(isOpen: boolean) => void` | Handler that is called when the overlay's open state changes. |
