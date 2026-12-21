import { CodeBlock, CopyButton } from '@ui-kit.ai/components'

const CODE = `const greet = (): void => {
    console.log("Hello, world!");
};

greet();`

export default function CodeBlockCopyButton() {
    return (
        <div
            className='m-auto w-full'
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
