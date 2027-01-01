import { IconFileCode } from "@tabler/icons-react";
import {
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  CodeBlock,
  CopyButton,
} from "@ui-kit.ai/components";

const CODE = `const greet = (): void => {
    console.log("Hello, world!");
};

greet();`;

export default function CodeBlockTitle() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <Card>
        <CardHeader variant="bordered">
          <CardTitle className="flex items-center gap-2 text-sm">
            <IconFileCode className="size-4 text-lo-contrast" />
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
    </div>
  );
}
