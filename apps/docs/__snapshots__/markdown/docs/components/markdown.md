# Markdown

`Markdown` renders Markdown, with GitHub's extensions, such as tables, in the library's styles.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/markdown)

```tsx
import { Markdown } from "@ui-kit.ai/components";

<Markdown>
  {`
# Markdown Component Example

This component renders **markdown** content with support for *various* features including \`inline code\`.

## Basic Text Formatting

You can use **bold**, *italic*, or ***both***. You can also use ~~strikethrough~~ text.

## Lists and Tasks

1. First ordered item
2. Second ordered item
   * Nested unordered item
   * Another nested item

- [x] Completed task
- [ ] Pending task

## Code Examples

Inline code: \`const greeting = "Hello, World!"\`

\`\`\`typescript
interface User {
    name: string;
    age: number;
}

function greet(user: User) {
    return \`Hello, \${user.name}!\`;
}
\`\`\`

## Tables and Quotes

| Feature | Support |
|---------|---------|
| Tables  | ✅      |
| Lists   | ✅      |
| Code    | ✅      |

> This is a blockquote that can contain
> multiple lines of text.

### Links and Images

[Visit our website](https://example.com)
`}
</Markdown>
```

## Props

### Markdown

| Prop | Type | Description |
| --- | --- | --- |
| `children` (required) | `string` | The Markdown to render. |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |
| `options` | `Options` | Options for [`react-markdown`](https://github.com/remarkjs/react-markdown#options). |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
