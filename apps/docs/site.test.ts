import type { DomainSnapshotAdapter } from "vitest";

import { globSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { gzipSync } from "node:zlib";
import { chromium } from "playwright";
import { afterAll, expect, Snapshots, test } from "vitest";

// The built docs, served from disk. Nothing goes to the network.
const OUT = path.join(import.meta.dirname, "out");
const ORIGIN = "http://docs.test";
const PAGES = globSync("**/*.html", { cwd: OUT })
  .filter((file) => !file.startsWith("_"))
  .map((file) => `/${file.replace(/(index)?\.html$/, "")}`);

// Lays text out unhinted, as macOS and Windows do, so a description measures
// the same on Linux, in CI, as it does for most people.
const browser = await chromium.launch({ args: ["--font-render-hinting=none"] });
afterAll(() => browser.close());

type Sizes = Record<string, number>;

// A size may differ from the recorded one by 3 kB, as builds of the same code vary a
// little. Accept a bigger change with `vitest -u`.
const sizes: DomainSnapshotAdapter<Sizes, Sizes> = {
  capture: (files) => weigh(files as Map<string, string>),
  match: (actual, recorded) => ({
    pass: Object.keys({ ...actual, ...recorded }).every(
      (type) => Math.abs((actual[type] ?? 0) - (recorded[type] ?? 0)) <= 3000,
    ),
  }),
  name: "sizes",
  parseExpected: JSON.parse,
  render: JSON.stringify,
};

declare module "vitest" {
  interface Matchers {
    toMatchSizes: () => void;
  }
}

expect.extend({
  toMatchSizes(files) {
    return Snapshots.toMatchDomainSnapshot.call(this, sizes, files);
  },
});

// Each page loads without errors, such as a hydration error, and keeps its size.
// A component's description fills one line of its page's header, but no more. In the
// rest of the docs, a paragraph or list item can wrap, but its last line is nearly full.
test.concurrent.for(PAGES)("%s", async (url, { expect }) => {
  const { errors, files, fill, ragged } = await visit(url);
  expect.soft(errors).toEqual([]);
  expect.soft(ragged, "the last line is too short").toEqual([]);
  if (fill != null) {
    expect
      .soft(fill, "the description is too short")
      .toBeGreaterThanOrEqual(0.95);
    expect.soft(fill, "the description wraps").toBeLessThanOrEqual(1);
  }
  expect(files).toMatchSizes();
});

test("every page is in the sitemap", ({ expect }) => {
  const sitemap = readFileSync(path.join(OUT, "sitemap.xml"), "utf8");
  const urls = [...sitemap.matchAll(/<loc>(.*)<\/loc>/g)].map(
    ([, url = ""]) => url,
  );

  expect(urls.map((url) => new URL(url).pathname).sort()).toEqual(
    PAGES.filter((page) => page !== "/404").sort(),
  );
});

/** The texts whose last line fills less than 90% of its width, and how much it does fill. */
async function findRagged(texts: Element[]) {
  await document.fonts.ready;
  return texts.flatMap((text) => {
    const content = document.createRange();
    content.selectNodeContents(text);
    const end = [...content.getClientRects()].at(-1)?.right ?? 0;
    const { left, width } = text.getBoundingClientRect();
    const fill = Math.round(((end - left) / width) * 100);
    return fill < 90 ? `${String(fill)}%: ${text.textContent}` : [];
  });
}

/** How much of its line a paragraph's text fills, from 0 to 1, or more when it wraps. */
async function measureFill(paragraph: HTMLElement) {
  await document.fonts.ready;
  paragraph.style.whiteSpace = "nowrap";
  const text = document.createRange();
  text.selectNodeContents(paragraph);
  return (
    text.getBoundingClientRect().width / paragraph.getBoundingClientRect().width
  );
}

async function visit(url: string) {
  // The narrowest width at which the docs' column is at its widest.
  const page = await browser.newPage({
    viewport: { height: 800, width: 1280 },
  });
  const errors: string[] = [];
  // Each file the page loads, and its type, such as `script` or `font`.
  const files = new Map<string, string>();
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") {
      errors.push(`${message.text()} ${message.location().url}`);
    }
  });
  await page.route("**", (route) => {
    const { origin, pathname } = new URL(route.request().url());
    if (origin !== ORIGIN) {
      return route.abort();
    }

    const found = [pathname, `${pathname}.html`, `${pathname}/index.html`]
      .map((name) => path.join(OUT, name))
      .find(
        (name) => statSync(name, { throwIfNoEntry: false })?.isFile() === true,
      );
    if (found == null) {
      return route.fulfill({ status: 404 });
    }

    files.set(found, route.request().resourceType());
    return route.fulfill({ path: found });
  });

  // Waits for code loaded later, such as Shiki, then for hydration to finish.
  await page.goto(ORIGIN + url, { waitUntil: "networkidle" });
  await page.evaluate(
    () => new Promise((resolve) => requestIdleCallback(resolve)),
  );
  const fill = url.startsWith("/docs/components/")
    ? await page.locator("main header p").evaluate(measureFill)
    : null;
  const ragged = url.startsWith("/docs/")
    ? await page
        // The docs' own text, so not its links, examples or tables.
        .locator(
          "main :is(p, li):not(:has(p), nav *, table *, [data-no-markdown] *)",
        )
        // Short on purpose, as each only links to a form library's docs.
        .filter({ hasNotText: /^See .+ docs for more\.$/ })
        .evaluateAll(findRagged)
    : [];
  await page.close();
  return { errors, files, fill, ragged };
}

/** The bytes of each type of file, after gzip. */
function weigh(files: Map<string, string>) {
  const bytes: Sizes = {};
  for (const [file, type] of files) {
    bytes[type] = (bytes[type] ?? 0) + gzipSync(readFileSync(file)).length;
  }
  return bytes;
}
