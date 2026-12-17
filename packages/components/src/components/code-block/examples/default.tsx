import { CodeBlock } from '@ui-kit.ai/components'

export default function CodeBlockDefault() {
    return (
        <CodeBlock language='typescript'>
            {`const greet = (): void => {
    console.log("Hello, world!");
};

greet();`}
        </CodeBlock>
    )
}
