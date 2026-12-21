import { CodeBlock, CopyButton } from '@ui-kit.ai/components'

const CODE = `const greet = (): void => {
    console.log("Hello, world!");
};

greet();`

export default function CodeBlockCopyButton() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <div className='relative'>
                <CodeBlock language='typescript'>{CODE}</CodeBlock>
                <CopyButton
                    className='absolute top-0 right-0'
                    value={CODE}
                />
            </div>
        </div>
    )
}
