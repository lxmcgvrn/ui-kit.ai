# TextArea

`TextArea` lets a user enter text that spans several lines, such as a comment or a long message.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/text-area)
-   [React Aria](https://react-aria.adobe.com/TextField)

```tsx
import { TextArea } from "@ui-kit.ai/components";

<TextArea placeholder="This is a placeholder" />
```

## Examples

### Borderless

```tsx
import { TextArea } from "@ui-kit.ai/components";

<TextArea isBorderless placeholder="This is a placeholder" />
```

### Disabled

```tsx
import { TextArea } from "@ui-kit.ai/components";

<TextArea aria-disabled placeholder="This is a placeholder" />
```

### Invalid

```tsx
import { TextArea } from "@ui-kit.ai/components";

<TextArea aria-invalid placeholder="This is a placeholder" />
```

## Props

| Prop | Type | Description |
| --- | --- | --- |
| `className` | `ClassNameOrFunction<InputRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. Default: `"react-aria-TextArea"` |
| `isBorderless` | `boolean` | Whether to hide the field's border, such as when it sits inside another bordered element. |
| `onHoverChange` | `(isHovering: boolean) => void` | Handler that is called when the hover state changes. |
| `onHoverEnd` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction ends. |
| `onHoverStart` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction starts. |
| `ref` | `React.ForwardedRef<HTMLTextAreaElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"textarea", InputRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `style` | `StyleOrFunction<InputRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |

Also takes the standard props of its [`<textarea>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/textarea) element.
