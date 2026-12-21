import { CodeBlock } from '@ui-kit.ai/components'

export default function CodeBlockLineNumbers() {
    return (
        <div
            className='m-auto w-full'
            data-example-layout
        >
            <CodeBlock
                language='typescript'
                showLineNumbers
            >
                {`const greet = (): void => {
    console.log("Hello, world!");
};

greet();`}
            </CodeBlock>
        </div>
    )
}
