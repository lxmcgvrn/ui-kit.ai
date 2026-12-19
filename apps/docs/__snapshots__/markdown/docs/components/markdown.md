# Markdown

`Markdown` renders Markdown, with GitHub's extensions, such as tables, in the library's styles.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/markdown)

```tsx
import { Markdown } from "@ui-kit.ai/components";

const README = `
## ui-kit.ai

A React component library for building **AI apps**. It works with a mouse, keyboard and _screen reader_.

\`\`\`bash
npm i @ui-kit.ai/components
\`\`\`

- Import \`Button\` or any other component
- Read the [docs](https://ui-kit.ai/docs/getting-started/introduction)
`;

<Markdown>{README}</Markdown>
```

## Props

### Markdown

| Prop | Type | Description |
| --- | --- | --- |
| `children` (required) | `string` | The Markdown to render. |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |
| `options` | `Options` | Options for [`react-markdown`](https://github.com/remarkjs/react-markdown#options). |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
