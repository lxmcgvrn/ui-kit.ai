import packageJson from "@ui-kit.ai/components/package.json";
import { globSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

import { toMarkdown } from "./lib/markdown";

const DOCS = "out/docs";
const SITE = packageJson.homepage;

/** The sections of `llms.txt`, by their folder, in the order the docs list them. */
const SECTIONS = [
  ["getting-started", "Getting started"],
  ["components", "Components"],
];

/** Writes a Markdown copy beside a docs page, and returns its entry in `llms.txt`. */
function writePage(page: string) {
  const html = readFileSync(page, "utf8").replaceAll(
    'href="/',
    `href="${SITE}/`,
  );
  const markdown = toMarkdown(html);
  const [, title, description] = /^# (.+)\n\n([^#\n].*)/.exec(markdown) ?? [];
  if (title == null || description == null) {
    throw new Error(`${page} doesn't start with a title and a paragraph`);
  }

  const [folder = ""] = path.relative(DOCS, page).split(path.sep);
  if (!SECTIONS.some(([name]) => name === folder)) {
    throw new Error(`${page} is in no section of llms.txt`);
  }

  const file = page.replace(/\.html$/, ".md");
  writeFileSync(file, markdown);

  return {
    folder,
    link: `- [${title}](${file.replace("out", SITE)}): ${description}`,
    title,
  };
}

const pages = globSync(`${DOCS}/**/*.html`)
  .map(writePage)
  .sort((a, b) => a.title.localeCompare(b.title));

const sections = SECTIONS.map(([folder, heading]) => {
  const links = pages
    .filter((page) => page.folder === folder)
    .map(({ link }) => link);

  return `## ${heading}\n\n${links.join("\n")}`;
});

// The format is described at https://llmstxt.org.
writeFileSync(
  "out/llms.txt",
  `# ui-kit.ai

> A React component library for building AI-powered applications.

${sections.join("\n\n")}
`,
);
