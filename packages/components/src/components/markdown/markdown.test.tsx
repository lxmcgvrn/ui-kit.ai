import { expect, test } from "vitest";
import { render } from "vitest-browser-react";

import { Markdown } from "./markdown";

const FENCE = "```ts\nconst a = 1\n```";

test("highlights a code block that names its language", async () => {
  const { container } = await render(<Markdown>{FENCE}</Markdown>);

  await expect
    .poll(() => container.querySelectorAll("pre span").length)
    .toBeGreaterThan(1);
  expect(container.querySelector("pre")?.textContent).toBe("const a = 1");
});

test("keeps code that a plugin has highlighted", async () => {
  const rehypeMark =
    () => (tree: { children: { children: { children: unknown[] }[] }[] }) => {
      const code = tree.children[0]?.children[0];
      if (code)
        code.children = [{ ...code, children: code.children, tagName: "mark" }];
    };
  const { container } = await render(
    <Markdown options={{ rehypePlugins: [rehypeMark] }}>{FENCE}</Markdown>,
  );

  expect(container.querySelector("pre mark")?.textContent).toBe(
    "const a = 1\n",
  );
});
