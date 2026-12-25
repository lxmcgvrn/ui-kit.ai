import { expect, test } from "vitest";
import { page } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import SheetDefault from "./examples/default";
import SheetPosition from "./examples/position";

test.for(
  COLOR_SCHEMES.flatMap((scheme) => [
    { button: "What’s new", Example: SheetDefault, name: "default", scheme },
    { button: "end", Example: SheetPosition, name: "position", scheme },
  ]),
)(
  "open sheet of $name, in $scheme",
  async ({ button, Example, name, scheme }) => {
    // the size of the card, so that the sheet slides over it
    await page.viewport(480, 270);
    const card = await renderCard(<Example />, scheme);

    await page.getByRole("button", { name: button }).click();

    await expect.element(page.getByRole("dialog")).toBeInViewport({ ratio: 1 });
    await card.toMatchScreenshot(`sheet/${name}/open-sheet-${scheme}`);
  },
);
