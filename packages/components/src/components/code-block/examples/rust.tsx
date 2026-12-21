import { CodeBlock } from '@ui-kit.ai/components'

export default function CodeBlockRust() {
    return (
        <div
            className='w-full'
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
