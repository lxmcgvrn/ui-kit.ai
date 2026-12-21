import { CodeBlock } from '@ui-kit.ai/components'

export default function CodeBlockDiff() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <CodeBlock language='diff'>
                {` const greet = (): void => {
-    console.log("Hello, world!");
+    console.log("Hello, everyone!");
 };`}
            </CodeBlock>
        </div>
    )
}
