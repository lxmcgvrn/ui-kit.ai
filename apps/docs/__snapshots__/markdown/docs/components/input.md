# Input

`Input` is the text box inside a field, such as a [`TextField`](https://ui-kit.ai/docs/components/text-field), with an optional icon at the start of it.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/input)

```tsx
import { Input } from "@ui-kit.ai/components";
import { LucideSearch } from "lucide-react";

<Input icon={<LucideSearch />} placeholder="This is a placeholder" />
```

## Examples

### Borderless

```tsx
import { Input } from "@ui-kit.ai/components";

<Input isBorderless placeholder="This is a placeholder" />
```

### Disabled

```tsx
import { Input } from "@ui-kit.ai/components";

<Input aria-disabled placeholder="This is a placeholder" />
```

### With Icon

```tsx
import { Input } from "@ui-kit.ai/components";
import { LucideSearch } from "lucide-react";

<Input icon={<LucideSearch />} placeholder="This is a placeholder" />
```

### Invalid

```tsx
import { Input } from "@ui-kit.ai/components";

<Input aria-invalid placeholder="This is a placeholder" />
```

## Props

| Prop | Type | Description |
| --- | --- | --- |
| `className` | `ClassNameOrFunction<InputRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. Default: `"react-aria-Input"` |
| `icon` | `React.ReactNode` | An icon shown at the start of the input. |
| `isBorderless` | `boolean` | Whether to hide the field's border, such as when it sits inside another bordered element. |
| `onHoverChange` | `(isHovering: boolean) => void` | Handler that is called when the hover state changes. |
| `onHoverEnd` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction ends. |
| `onHoverStart` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction starts. |
| `placeholder` | `string` | Temporary text that occupies the text input when it is empty. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/placeholder). |
| `ref` | `React.ForwardedRef<HTMLInputElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"input", InputRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `style` | `StyleOrFunction<InputRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |

Also takes the standard props of its [`<input>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input) element.
