import { CodeBlock } from '@ui-kit.ai/components'

export default function CodeBlockLineNumbers() {
    return (
        <CodeBlock
            language='typescript'
            showLineNumbers
        >
            {`const greet = (): void => {
    console.log("Hello, world!");
};

greet();`}
        </CodeBlock>
    )
}
