import { globSync, readFileSync } from "node:fs";
import path from "node:path";
import { test } from "vitest";

// The built docs' Markdown copies and their index, so a review shows how they change.
const OUT = path.join(import.meta.dirname, "out");
const FILES = globSync(["docs/**/*.md", "llms.txt"], { cwd: OUT });

test.for(FILES)("%s", async (file, { expect }) => {
  const markdown = readFileSync(path.join(OUT, file), "utf8");

  await expect(markdown).toMatchFileSnapshot(`__snapshots__/markdown/${file}`);
});

test("every docs page links to its Markdown copy", ({ expect }) => {
  const unlinked = globSync("docs/**/*.html", { cwd: OUT }).filter((page) => {
    const html = readFileSync(path.join(OUT, page), "utf8");
    const copy = page.replace(/\.html$/, ".md");

    return !html.includes(
      `<link rel="alternate" type="text/markdown" href="/${copy}"/>`,
    );
  });

  expect(unlinked).toEqual([]);
});
