import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { expect, test } from "vitest";

import { formatExample } from "./format-example";

const FIXTURES = path.join(import.meta.dirname, "fixtures");

test.each(readdirSync(FIXTURES))("%s", async (file) => {
  const source = readFileSync(path.join(FIXTURES, file), "utf8");

  expect(await formatExample(source)).toMatchSnapshot();
});
