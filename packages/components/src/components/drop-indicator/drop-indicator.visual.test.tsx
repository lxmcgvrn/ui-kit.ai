import { expect, onTestFinished, test } from "vitest";
import { page, userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import DropIndicatorDefault from "./examples/default";
import DropIndicatorTable from "./examples/table";
import DropIndicatorTree from "./examples/tree";

test.each(
  COLOR_SCHEMES.flatMap((scheme) => [
    { example: <DropIndicatorDefault />, name: "default", scheme },
    { example: <DropIndicatorTable />, name: "table", scheme },
    { example: <DropIndicatorTree />, name: "tree", scheme },
  ]),
)(
  "line where a dragged row will land, in $name, in $scheme",
  async ({ example, name, scheme }) => {
    const card = await renderCard(example, scheme);
    // a drag lasts until it ends, even after its list is gone
    onTestFinished(() => userEvent.keyboard("{Escape}"));
    await userEvent.tab();
    await userEvent.keyboard("{ArrowRight}{Enter}");
    await expect
      .element(page.getByRole("button", { name: /^Insert/ }).first())
      .toBeInTheDocument();
    await userEvent.keyboard("{ArrowDown}");
    await card.toMatchScreenshot(`drop-indicator/${name}/drag-row-${scheme}`);
  },
);
