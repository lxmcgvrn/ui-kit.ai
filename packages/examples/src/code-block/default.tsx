'use client'

import { Card, CardBody, CodeBlock } from '@ui-kit.ai/components'

export default function CodeBlockDefault() {
    return (
        <Card>
            <CardBody>
                <CodeBlock language='typescript'>
                    {`const greet = (): void => {
    console.log("Hello, world!");
};

greet();`}
                </CodeBlock>
            </CardBody>
        </Card>
    )
}
