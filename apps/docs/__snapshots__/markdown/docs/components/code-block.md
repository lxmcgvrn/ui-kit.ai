# CodeBlock

`CodeBlock` shows code, highlighted by Shiki. It has no frame of its own, so put it inside a [`Card`](https://ui-kit.ai/docs/components/card).

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/code-block)

```tsx
import { CodeBlock } from "@ui-kit.ai/components";

export default function CodeBlockDefault() {
  return (
    <CodeBlock language="typescript">
      {`const greet = (): void => {
    console.log("Hello, world!");
};

greet();`}
    </CodeBlock>
  );
}
```

## Examples

### Title

```tsx
import { IconFileCode } from "@tabler/icons-react";
import { Card, CardBody, CardHeader, CardTitle, CodeBlock, CopyButton } from "@ui-kit.ai/components";

const CODE = `const greet = (): void => {
    console.log("Hello, world!");
};

greet();`;

<Card>
  <CardHeader variant="bordered">
    <CardTitle className="flex items-center gap-2 text-sm">
      <IconFileCode className="text-lo-contrast size-4" />
      greet.ts
    </CardTitle>
    <CopyButton value={CODE} />
  </CardHeader>
  <CardBody>
    <CodeBlock language="typescript" showLineNumbers>
      {CODE}
    </CodeBlock>
  </CardBody>
</Card>
```

### Copy button

```tsx
import { CodeBlock, CopyButton } from "@ui-kit.ai/components";

const CODE = `const greet = (): void => {
    console.log("Hello, world!");
};

greet();`;

<div className="relative">
  <CodeBlock language="typescript">{CODE}</CodeBlock>
  <CopyButton className="absolute top-0 right-0" value={CODE} />
</div>
```

### Line numbers

```tsx
import { CodeBlock } from "@ui-kit.ai/components";

export default function CodeBlockLineNumbers() {
  return (
    <CodeBlock language="typescript" showLineNumbers>
      {`const greet = (): void => {
    console.log("Hello, world!");
};

greet();`}
    </CodeBlock>
  );
}
```

### Wrapped lines

```tsx
import { CodeBlock } from "@ui-kit.ai/components";

<CodeBlock className="whitespace-pre-wrap" language="shell">
  {`curl https://api.example.com/greetings --header "Content-Type: application/json" --data '{"message": "Hello, world!"}'`}
</CodeBlock>
```

### Language

#### Diff

```tsx
import { CodeBlock } from "@ui-kit.ai/components";

<CodeBlock language="diff">
  {` const greet = (): void => {
-    console.log("Hello, world!");
+    console.log("Hello, everyone!");
 };`}
</CodeBlock>
```

#### Python

```tsx
import { CodeBlock } from "@ui-kit.ai/components";

<CodeBlock language="python">
  {`def greet():
    print("Hello, world!")

greet()`}
</CodeBlock>
```

#### Rust

```tsx
import { CodeBlock } from "@ui-kit.ai/components";

export default function CodeBlockRust() {
  return (
    <CodeBlock language="rust">
      {`fn main() {
    println!("Hello, world!");
}`}
    </CodeBlock>
  );
}
```

## Props

### CodeBlock

Takes any prop of [the `<pre>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/pre), such as `role` or `onClick`, and these of its own:

| Prop | Type | Description |
| --- | --- | --- |
| `children` (required) | `string` | The code to show. |
| `language` | `string` | The language to highlight, such as `tsx`. The code is plain without one. |
| `showLineNumbers` | `boolean` | Whether to number each line. Copied code leaves the numbers out. Default: `false` |
