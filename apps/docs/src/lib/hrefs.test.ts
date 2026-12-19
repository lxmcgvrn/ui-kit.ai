import packageJson from "@ui-kit.ai/components/package.json";
import { existsSync, globSync } from "node:fs";
import path from "node:path";
import { expect, test, vi } from "vitest";

// `next.config.mjs` sets it for the docs.
vi.stubEnv("REPOSITORY_URL", packageJson.repository.url);
const { hrefs } = await import("./hrefs");

const COMPONENTS = path.join(
  import.meta.dirname,
  "../../node_modules/@ui-kit.ai/components/src/components",
);
const REPO = path.join(import.meta.dirname, "../../../..");

// Moving the components would otherwise only break the links on GitHub.
test("links every example to its file in the repo", () => {
  const files = globSync("*/examples/*.tsx", { cwd: COMPONENTS });
  const missing = files.filter((file) => {
    const url = hrefs.githubComponentUrl(file);
    return !existsSync(
      path.join(REPO, url.replace(`${hrefs.githubUrl}/blob/main/`, "")),
    );
  });

  expect(files).not.toEqual([]);
  expect(missing).toEqual([]);
});
