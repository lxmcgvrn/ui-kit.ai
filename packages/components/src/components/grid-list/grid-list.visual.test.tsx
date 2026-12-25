import { test } from "vitest";
import { userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import { Loader } from "../loader/loader";
import GridListDefault from "./examples/default";
import GridListSelection from "./examples/selection";
import {
  GridList,
  GridListItem,
  GridListItemText,
  GridListLoadMoreItem,
} from "./grid-list";

test.each(COLOR_SCHEMES)("focused row with a button, in %s", async (scheme) => {
  const card = await renderCard(<GridListDefault />, scheme);
  await userEvent.tab();
  await card.toMatchScreenshot(`grid-list/default/focus-row-${scheme}`);
});

test.each(COLOR_SCHEMES)(
  "focused row with a checkbox, in %s",
  async (scheme) => {
    const card = await renderCard(<GridListSelection />, scheme);
    await userEvent.tab();
    await card.toMatchScreenshot(`grid-list/selection/focus-row-${scheme}`);
  },
);

test.each(COLOR_SCHEMES)("loading more rows, in %s", async (scheme) => {
  const card = await renderCard(
    <GridList aria-label="Issues" className="max-w-sm">
      <GridListItem textValue="Issue 1">
        <GridListItemText>Issue 1</GridListItemText>
      </GridListItem>
      <GridListLoadMoreItem isLoading>
        <Loader /> Loading more…
      </GridListLoadMoreItem>
    </GridList>,
    scheme,
  );
  await card.toMatchScreenshot(`grid-list/load-more/loading-row-${scheme}`);
});
