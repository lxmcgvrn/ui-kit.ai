'use client'

import { CodeBlock } from '@ui-kit.ai/components'

export default function CodeBlockTypeScript() {
    return (
        <CodeBlock language='typescript'>
            {`const greet = (): void => {
    console.log("Hello, world!");
};

greet();`}
        </CodeBlock>
    )
}
