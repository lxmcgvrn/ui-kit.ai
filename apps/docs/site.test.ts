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
// Its text fills its last line, and a component's description is a single line.
test.concurrent.for(PAGES)("%s", async (url, { expect }) => {
  const { descriptions, errors, files, texts } = await visit(url);
  expect.soft(errors).toEqual([]);
  expect
    .soft(descriptions.filter(({ fill, lines }) => fill < 95 || lines > 1))
    .toEqual([]);
  expect.soft(texts.filter(({ fill }) => fill < 90)).toEqual([]);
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

/** How many lines each text has, and how much of the last one it fills, as a percentage. */
async function measure(texts: Element[]) {
  await document.fonts.ready;
  return texts.map((text) => {
    const content = document.createRange();
    content.selectNodeContents(text);
    const end = [...content.getClientRects()].at(-1)?.right ?? 0;
    const { height, left, width } = text.getBoundingClientRect();
    return {
      fill: Math.round(((end - left) / width) * 100),
      lines: Math.round(height / parseFloat(getComputedStyle(text).lineHeight)),
      text: text.textContent,
    };
  });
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
  const descriptions = await page
    .locator("main > header p")
    .evaluateAll(measure);
  const texts = await page
    .locator("main > p, main > :is(ul, ol) > li")
    .evaluateAll(measure);
  await page.close();
  return { descriptions, errors, files, texts };
}

/** The bytes of each type of file, after gzip. */
function weigh(files: Map<string, string>) {
  const bytes: Sizes = {};
  for (const [file, type] of files) {
    bytes[type] = (bytes[type] ?? 0) + gzipSync(readFileSync(file)).length;
  }
  return bytes;
}
