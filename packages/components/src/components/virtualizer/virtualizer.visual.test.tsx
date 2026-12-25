import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import VirtualizerTable from "./examples/table";

test.each(COLOR_SCHEMES)(
  "rows under a table's header, in %s",
  async (scheme) => {
    const card = await renderCard(<VirtualizerTable />, scheme);
    await userEvent.wheel(page.getByRole("grid"), { delta: { y: 1020 } });
    await expect.element(page.getByText("Issue 27")).toBeVisible();
    await card.toMatchScreenshot(`virtualizer/table/scrolled-table-${scheme}`);
  },
);
