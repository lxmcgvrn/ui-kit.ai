# Input

`Input` is the text box inside a field, such as a [`TextField`](https://ui-kit.ai/docs/components/text-field), with an optional icon at the start of it.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/input)

```tsx
import { Input } from "@ui-kit.ai/components";
import { SearchIcon } from "lucide-react";

<Input icon={<SearchIcon />} placeholder="This is a placeholder" />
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
import { SearchIcon } from "lucide-react";

<Input icon={<SearchIcon />} placeholder="This is a placeholder" />
```

### Invalid

```tsx
import { Input } from "@ui-kit.ai/components";

<Input aria-invalid placeholder="This is a placeholder" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string \| ((values: InputRenderProps & { defaultClassName: string \| undefined }) => string)` |  | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `icon` | `React.ReactNode` |  | An icon shown at the start of the input. |
| `isBorderless` | `boolean` |  | Whether to hide the field's border, such as when it sits inside another bordered element. |
| `onHoverChange` | `(isHovering: boolean) => void` |  | Handler that is called when the hover state changes. |
| `onHoverEnd` | `(e: HoverEvent) => void` |  | Handler that is called when a hover interaction ends. |
| `onHoverStart` | `(e: HoverEvent) => void` |  | Handler that is called when a hover interaction starts. |
| `ref` | `React.ForwardedRef<HTMLInputElement>` |  | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `style` | `React.CSSProperties \| ((values: InputRenderProps & { defaultStyle: React.CSSProperties }) => React.CSSProperties \| undefined)` |  | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |

Also takes the standard props of its HTML element.
