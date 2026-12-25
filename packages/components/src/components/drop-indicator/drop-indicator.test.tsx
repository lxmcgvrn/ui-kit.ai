import type { ReactNode } from "react";
import type { DropTarget as RACDropTarget } from "react-aria-components";

import { createRef } from "react";
import { useDragAndDrop } from "react-aria-components";
import { expect, onTestFinished, test } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import { GridList, GridListItem } from "../grid-list/grid-list";
import { DropIndicator } from "./drop-indicator";
import DropIndicatorDefault from "./examples/default";
import DropIndicatorTable from "./examples/table";
import DropIndicatorTree from "./examples/tree";

/** A list with one row, which shows an indicator above and below it while it's dragged. */
function List({
  renderDropIndicator,
}: {
  renderDropIndicator: (target: RACDropTarget) => ReactNode;
}) {
  const { dragAndDropHooks } = useDragAndDrop({
    getItems: () => [{ "text/plain": "Logo" }],
    onReorder: () => undefined,
    renderDropIndicator: (target) => <>{renderDropIndicator(target)}</>,
  });

  return (
    <GridList aria-label="Files" dragAndDropHooks={dragAndDropHooks}>
      <GridListItem id="logo" textValue="Logo">
        Logo
      </GridListItem>
      <GridListItem id="notes" textValue="Notes">
        Notes
      </GridListItem>
    </GridList>
  );
}
List.displayName = "List";

test.each([
  { Example: DropIndicatorDefault, name: "GridList" },
  { Example: DropIndicatorTable, name: "Table" },
])("shows where a row dragged in a $name will land", async ({ Example }) => {
  const screen = await render(<Example />);
  const rows = () =>
    screen
      .getByRole("row", { name: /^(Design|Build|Test)/ })
      .elements()
      .map((row) => /Design|Build|Test/.exec(row.textContent)?.[0]);
  expect(rows()).toEqual(["Design", "Build", "Test"]);

  await dragRow();
  await expect
    .element(
      screen.getByRole("button", { name: "Insert between Design and Build" }),
    )
    .toHaveFocus();
  await userEvent.keyboard("{ArrowDown}{Enter}");

  await expect.poll(rows).toEqual(["Build", "Design", "Test"]);
});

test("moves a row into another in a Tree", async () => {
  const screen = await render(<DropIndicatorTree />);

  await dragRow("{End}");
  await expect
    .element(screen.getByRole("button", { name: "Insert before src" }))
    .toBeInTheDocument();
  await userEvent.keyboard("{Home}{ArrowDown}");
  await expect
    .element(screen.getByRole("button", { name: "Drop on src" }))
    .toHaveFocus();
  await userEvent.keyboard("{Enter}");

  await expect
    .element(screen.getByRole("row", { name: "button.mdx" }))
    .toHaveAttribute("aria-posinset", "1");
});

test("gives its render props to `className` and `children`", async () => {
  const screen = await render(
    <List
      renderDropIndicator={(target) => (
        <DropIndicator
          className={({ isDropTarget }) => (isDropTarget ? "on" : "off")}
          target={target}
        >
          {({ isDropTarget }) => (isDropTarget ? "Here" : "Not here")}
        </DropIndicator>
      )}
    />,
  );

  await dragRow();

  await expect
    .element(screen.getByRole("row").filter({ hasText: /^Here/ }))
    .toHaveClass("on");
});

test("allows overriding its styles with `className`", async () => {
  const list = (className?: string) => (
    <List
      renderDropIndicator={(target) => (
        <DropIndicator className={className} target={target} />
      )}
    />
  );
  const screen = await render(list());
  await dragRow();
  const indicator = screen.getByRole("row", { name: "Insert before Logo" });
  await expect.element(indicator).toHaveClass("outline-focus");

  await screen.rerender(list("outline-current"));

  await expect.element(indicator).toHaveClass("outline-current");
  await expect.element(indicator).not.toHaveClass("outline-focus");
});

test("gives its ref to its root element", async () => {
  const ref = createRef<HTMLElement>();
  const screen = await render(
    <List
      renderDropIndicator={(target) =>
        target.type === "item" && target.key === "logo" ? (
          <DropIndicator ref={ref} target={target} />
        ) : null
      }
    />,
  );

  await dragRow();

  await expect
    .element(screen.getByRole("row", { name: "Insert before Logo" }))
    .toBeInTheDocument();
  expect(ref.current).toBe(
    screen.getByRole("row", { name: "Insert before Logo" }).element(),
  );
});

/** Drags the first row, or the one that `keys` move to, by its handle. */
async function dragRow(keys = "") {
  // a drag lasts until it ends, even after its list is gone
  onTestFinished(() => userEvent.keyboard("{Escape}"));
  await userEvent.tab();
  await userEvent.keyboard(`${keys}{ArrowRight}{Enter}`);
}
