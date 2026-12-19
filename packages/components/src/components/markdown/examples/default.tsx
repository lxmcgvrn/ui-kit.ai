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

export default function MarkdownDefault() {
  return <Markdown>{RELEASE_NOTES}</Markdown>;
}
