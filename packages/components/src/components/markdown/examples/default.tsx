import { Markdown } from '@ui-kit.ai/components'

const README = `
## ui-kit.ai

A React component library for building **AI apps**. It works with a mouse, keyboard and _screen reader_.

\`\`\`bash
npm i @ui-kit.ai/components
\`\`\`

- Import \`Button\` or any other component
- Read the [docs](https://ui-kit.ai/docs/getting-started/introduction)
`

export default function MarkdownDefault() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <Markdown>{README}</Markdown>
        </div>
    )
}
