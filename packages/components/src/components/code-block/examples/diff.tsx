import { CodeBlock } from '@ui-kit.ai/components'

export default function CodeBlockDiff() {
    return (
        <CodeBlock language='diff'>
            {` const greet = (): void => {
-    console.log("Hello, world!");
+    console.log("Hello, everyone!");
 };`}
        </CodeBlock>
    )
}
