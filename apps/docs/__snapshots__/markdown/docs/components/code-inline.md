# CodeInline

`CodeInline` shows a short piece of code within a line of text, with syntax highlighting by Shiki.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/code-inline)

```tsx
import { CodeInline } from "@ui-kit.ai/components";

<CodeInline language="typescript">console.log("Hello")</CodeInline>
```

## Examples

### Python

```tsx
import { CodeInline } from "@ui-kit.ai/components";

<CodeInline language="python">greeting = "Hello"</CodeInline>
```

### Rust

```tsx
import { CodeInline } from "@ui-kit.ai/components";

<CodeInline language="rust">let greeting = "Hello";</CodeInline>
```

### TypeScript

```tsx
import { CodeInline } from "@ui-kit.ai/components";

<CodeInline language="typescript">const greeting: string = "Hello"</CodeInline>
```

## Props

### CodeInline

| Prop | Type | Description |
| --- | --- | --- |
| `children` (required) | `string` | The code to show. |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |
| `language` | `string` | The language to highlight, such as `tsx`. The code is plain without one. |
| `ref` | `React.ForwardedRef<HTMLElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
