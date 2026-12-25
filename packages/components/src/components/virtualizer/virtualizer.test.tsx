import { expect, test } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import { ListLayout } from "../../lib/react-aria";
import { GridList, GridListItem } from "../grid-list/grid-list";
import { Virtualizer } from "./virtualizer";

const issues = Array.from({ length: 5000 }, (_, index) => ({
  id: `Issue ${index + 1}`,
}));

const virtualizer = (
  <Virtualizer layout={ListLayout} layoutOptions={{ rowSize: 20 }}>
    <GridList
      aria-label="Issues"
      items={issues}
      style={{ height: 200, overflow: "auto" }}
    >
      {({ id }) => <GridListItem textValue={id}>{id}</GridListItem>}
    </GridList>
  </Virtualizer>
);

test("renders only the rows in view, and says how many there are", async () => {
  const screen = await render(virtualizer);

  await expect
    .element(screen.getByRole("row", { exact: true, name: "Issue 1" }))
    .toBeVisible();
  expect(screen.getByRole("row").elements().length).toBeLessThan(50);
  await expect
    .element(screen.getByRole("grid"))
    .toHaveAttribute("aria-rowcount", "5000");
});

test("renders more rows as a user moves to them", async () => {
  const screen = await render(virtualizer);
  const last = screen.getByRole("row", { name: "Issue 5000" });
  await expect.element(last).not.toBeInTheDocument();

  await userEvent.tab();
  await userEvent.keyboard("{End}");

  await expect.element(last).toHaveFocus();
});
