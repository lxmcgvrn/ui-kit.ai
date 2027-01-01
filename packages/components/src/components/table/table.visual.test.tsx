import { test } from "vitest";
import { page, userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import TableCompact from "./examples/compact";
import TableDefault from "./examples/default";
import TableLinks from "./examples/links";

test.each(COLOR_SCHEMES)("focus ring on a row, in %s", async (scheme) => {
  const card = await renderCard(<TableDefault />, scheme);
  await userEvent.tab();
  await card.toMatchScreenshot(`table/default/focus-row-${scheme}`);
});

test.each(COLOR_SCHEMES)("focus ring on a cell, in %s", async (scheme) => {
  const card = await renderCard(<TableDefault />, scheme);
  await userEvent.tab();
  await userEvent.keyboard("{ArrowRight}");
  await card.toMatchScreenshot(`table/default/focus-cell-${scheme}`);
});

test.each(COLOR_SCHEMES)("focus ring on a column, in %s", async (scheme) => {
  const card = await renderCard(<TableDefault />, scheme);
  await userEvent.tab();
  await userEvent.keyboard("{ArrowUp}");
  await card.toMatchScreenshot(`table/default/focus-column-${scheme}`);
});

test.each(COLOR_SCHEMES)(
  "focus ring on a row of a compact table, in %s",
  async (scheme) => {
    const card = await renderCard(<TableCompact />, scheme);
    await userEvent.tab();
    await card.toMatchScreenshot(`table/compact/focus-row-${scheme}`);
  },
);

test.each(COLOR_SCHEMES)("hover on a row that links, in %s", async (scheme) => {
  const card = await renderCard(<TableLinks />, scheme);
  await page.getByRole("row", { name: "Tailwind CSS" }).hover();
  await card.toMatchScreenshot(`table/links/hover-row-${scheme}`);
});
