import { CodeBlock } from '@ui-kit.ai/components'

export default function CodeBlockWrappedLines() {
    return (
        <CodeBlock
            className='whitespace-pre-wrap'
            language='shell'
        >
            {`curl https://api.example.com/greetings --header "Content-Type: application/json" --data '{"message": "Hello, world!"}'`}
        </CodeBlock>
    )
}
