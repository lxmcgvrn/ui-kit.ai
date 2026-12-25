import { test } from "vitest";
import { userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import { Loader } from "../loader/loader";
import TableCompact from "./examples/compact";
import TableDefault from "./examples/default";
import TableResizing from "./examples/resizing";
import {
  Cell,
  Column,
  Row,
  Table,
  TableBody,
  TableHeader,
  TableLoadMoreItem,
} from "./table";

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

test.each(COLOR_SCHEMES)("loading more rows, in %s", async (scheme) => {
  const card = await renderCard(
    <Table aria-label="Issues" className="max-w-sm">
      <TableHeader>
        <Column isRowHeader>Title</Column>
        <Column>Status</Column>
      </TableHeader>
      <TableBody>
        <Row>
          <Cell>Issue 1</Cell>
          <Cell>Open</Cell>
        </Row>
        <TableLoadMoreItem isLoading>
          <Loader /> Loading more…
        </TableLoadMoreItem>
      </TableBody>
    </Table>,
    scheme,
  );
  await card.toMatchScreenshot(`table/load-more/loading-row-${scheme}`);
});

test.each(COLOR_SCHEMES)("focus ring on a resizer, in %s", async (scheme) => {
  const card = await renderCard(<TableResizing />, scheme);
  await userEvent.tab();
  await userEvent.keyboard("{ArrowUp}{ArrowRight}");
  await card.toMatchScreenshot(`table/resizing/focus-resizer-${scheme}`);
});
