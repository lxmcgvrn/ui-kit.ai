import { Card, CardBody, CardHeader, CardTitle, CodeBlock, CopyButton } from '@ui-kit.ai/components'
import { LucideFileJson } from 'lucide-react'

const CODE = `const greet = (): void => {
    console.log("Hello, world!");
};

greet();`

export default function CodeBlockTitle() {
    return (
        <Card>
            <CardHeader variant='bordered'>
                <CardTitle className='flex items-center gap-2 text-sm'>
                    <LucideFileJson className='text-lo-contrast size-4' />
                    greet.ts
                </CardTitle>
                <CopyButton value={CODE} />
            </CardHeader>
            <CardBody>
                <CodeBlock
                    language='typescript'
                    showLineNumbers
                >
                    {CODE}
                </CodeBlock>
            </CardBody>
        </Card>
    )
}
