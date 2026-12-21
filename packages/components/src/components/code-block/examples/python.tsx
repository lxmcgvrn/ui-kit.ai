import { CodeBlock } from '@ui-kit.ai/components'

export default function CodeBlockPython() {
    return (
        <div
            className='m-auto w-full'
            data-example-layout
        >
            <CodeBlock language='python'>
                {`def greet():
    print("Hello, world!")

greet()`}
            </CodeBlock>
        </div>
    )
}
