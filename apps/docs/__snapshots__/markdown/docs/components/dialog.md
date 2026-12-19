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

Also takes the standard props of its element.
