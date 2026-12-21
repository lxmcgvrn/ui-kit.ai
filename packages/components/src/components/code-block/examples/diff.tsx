import { CodeBlock } from '@ui-kit.ai/components'

export default function CodeBlockDiff() {
    return (
        <div
            className='m-auto w-full'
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
