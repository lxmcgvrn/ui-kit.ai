import * as library from "@ui-kit.ai/components";
import path from "node:path";
import { type ComponentType, createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";

import { createComponentReader } from "./components";

const PAGES = path.join(import.meta.dirname, "../app/docs/components");
const getComponent = createComponentReader("@ui-kit.ai/components", PAGES);

// Reading every component's types is slow. `-u` updates the list, which the docs read, as a page can't render a component to a string itself.
test(
  "elements.json has the element that each component passes its element's props to",
  { timeout: 30_000 },
  async () => {
    const elements = Object.entries(library)
      .filter(
        ([name]) =>
          /^[A-Z]/.test(name) && getComponent(name).elementProps === "all",
      )
      .map(([name, component]) => [
        name,
        findElement(component as ComponentType),
      ])
      .sort();

    await expect(
      `${JSON.stringify(Object.fromEntries(elements), null, 4)}\n`,
    ).toMatchFileSnapshot("elements.json");
  },
);

/** Renders a component with a marker, and finds the element that gets it. */
function findElement(component: ComponentType) {
  // `CodeBlock` needs some code, and an `<input>` can't have any children.
  const children = component.displayName === "CodeBlock" ? "code" : undefined;
  const props = { children, "data-probe": "" } as object;
  const tags = renderToStaticMarkup(createElement(component, props)).split("<");
  const elements = tags
    .filter((tag) => tag.includes("data-probe"))
    .map((tag) => tag.split(" ")[0]);

  expect(elements, component.displayName).toHaveLength(1);
  return elements[0];
}
