import { CodeBlock } from '@ui-kit.ai/components'

export default function CodeBlockDefault() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <CodeBlock language='typescript'>
                {`const greet = (): void => {
    console.log("Hello, world!");
};

greet();`}
            </CodeBlock>
        </div>
    )
}
