import { test } from "vitest";
import { userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import { Loader } from "../loader/loader";
import TreeSelection from "./examples/selection";
import {
  Tree,
  TreeItem,
  TreeItemContent,
  TreeItemText,
  TreeLoadMoreItem,
} from "./tree";

test.each(COLOR_SCHEMES)("focused row that folds, in %s", async (scheme) => {
  const card = await renderCard(<TreeSelection />, scheme);
  await userEvent.tab();
  await card.toMatchScreenshot(`tree/selection/focus-row-${scheme}`);
});

test.each(COLOR_SCHEMES)("loading more rows, in %s", async (scheme) => {
  const card = await renderCard(
    <Tree aria-label="Issues" className="w-3xs">
      <TreeItem textValue="Issue 1">
        <TreeItemContent>
          <TreeItemText>Issue 1</TreeItemText>
        </TreeItemContent>
      </TreeItem>
      <TreeLoadMoreItem isLoading>
        <Loader /> Loading more…
      </TreeLoadMoreItem>
    </Tree>,
    scheme,
  );
  await card.toMatchScreenshot(`tree/load-more/loading-row-${scheme}`);
});
