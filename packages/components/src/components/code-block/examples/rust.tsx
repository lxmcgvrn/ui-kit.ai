import { CodeBlock } from '@ui-kit.ai/components'

export default function CodeBlockRust() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <CodeBlock language='rust'>
                {`fn main() {
    println!("Hello, world!");
}`}
            </CodeBlock>
        </div>
    )
}
