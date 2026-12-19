# Markdown

`Markdown` renders Markdown, with GitHub's extensions, such as tables, in the library's styles.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/markdown)

```tsx
import { Markdown } from "@ui-kit.ai/components";

const RELEASE_NOTES = `
## Version 2.0

This release makes **search** _much_ faster. Read the [guide](https://example.com) to upgrade.

- Results appear as you type
- \`Escape\` clears the field

\`\`\`ts
const results = search('shoes')
\`\`\`
`;

<Markdown>{RELEASE_NOTES}</Markdown>
```

## Props

| Prop | Type | Description |
| --- | --- | --- |
| `children` (required) | `string` | The Markdown to render. |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |
| `options` | `Options` | Options for [`react-markdown`](https://github.com/remarkjs/react-markdown#options). |
