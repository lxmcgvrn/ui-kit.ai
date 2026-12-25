import { createRef, useState } from "react";
import { expect, test } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import FilterMenuDateRange from "./examples/date-range";
import {
  FilterMenu,
  FilterMenuGroup,
  type FilterMenuGroupProps,
  type FilterMenuGroupValue,
  type FilterMenuProps,
} from "./filter-menu";

const statuses = [
  { id: "open", textValue: "Open" },
  { id: "merged", textValue: "Merged" },
  { id: "closed", textValue: "Closed" },
];

function Filters({
  status,
  value: initialValue = {},
  ...props
}: Partial<FilterMenuGroupProps> & { status?: Partial<FilterMenuProps> }) {
  const [value, setValue] = useState<FilterMenuGroupValue>(initialValue);

  return (
    <>
      <FilterMenuGroup {...props} onChange={setValue} value={value}>
        <FilterMenu id="status" items={statuses} {...status}>
          Status
        </FilterMenu>
        <FilterMenu id="package" items={[{ id: "docs", textValue: "docs" }]}>
          Package
        </FilterMenu>
      </FilterMenuGroup>
      <output>{JSON.stringify(value)}</output>
    </>
  );
}
Filters.displayName = "Filters";

test("adds a filter once a user picks a value, and keeps its menu open for more", async () => {
  const screen = await render(<Filters />);

  await screen.getByRole("button", { name: "Add filter" }).click();
  await screen.getByRole("menuitem", { name: "Status" }).click();
  await screen.getByRole("menuitemcheckbox", { name: "Merged" }).click();
  await screen.getByRole("menuitemcheckbox", { name: "Open" }).click();

  await expect
    .element(screen.getByRole("menuitemcheckbox", { name: "Closed" }))
    .toBeVisible();
  await expect.element(screen.getByText("Merged, Open")).toBeInTheDocument();
  await expect
    .element(screen.getByText('{"status":["merged","open"]}'))
    .toBeInTheDocument();
});

test("adds a filter with the keyboard, and gives the focus back to its button", async () => {
  const screen = await render(<Filters />);

  await userEvent.tab();
  await userEvent.keyboard("{Enter}");
  await expect
    .element(screen.getByRole("menuitem", { name: "Status" }))
    .toHaveFocus();
  await userEvent.keyboard("{ArrowRight}");
  await expect
    .element(screen.getByRole("menuitemcheckbox", { name: "Open" }))
    .toHaveFocus();
  await userEvent.keyboard("{Enter}{Escape}{Escape}");

  await expect
    .element(screen.getByRole("button", { name: "Status Open" }))
    .toBeVisible();
  await expect
    .element(screen.getByRole("button", { name: "Add filter" }))
    .toHaveFocus();
});

test("shows the text of its button only while it has no filters", async () => {
  const screen = await render(<Filters value={{ status: ["open"] }} />);
  const addButton = screen.getByRole("button", { name: "Add filter" });

  await expect.element(addButton).not.toHaveTextContent("Add filter...");
  await screen.getByRole("button", { name: "Remove" }).click();

  await expect.element(addButton).toHaveTextContent("Add filter...");
});

test("changes the values of a filter from its own menu", async () => {
  const screen = await render(<Filters value={{ status: ["open"] }} />);

  await screen.getByRole("button", { name: "Status Open" }).click();
  await screen.getByRole("menuitemcheckbox", { name: "Closed" }).click();
  await userEvent.keyboard("{Escape}");

  await expect
    .element(screen.getByRole("button", { name: "Status Open, Closed" }))
    .toBeVisible();
});

test("replaces the value of a filter, and closes its menu, when only one can be picked", async () => {
  const screen = await render(
    <Filters
      status={{ selectionMode: "single" }}
      value={{ status: ["open"] }}
    />,
  );

  await screen.getByRole("button", { name: "Status Open" }).click();
  await screen.getByRole("menuitemradio", { name: "Closed" }).click();

  await expect
    .element(screen.getByRole("button", { name: "Status Closed" }))
    .toBeVisible();
  await expect.element(screen.getByRole("menu")).not.toBeInTheDocument();
});

test("removes a filter with its button, and moves the focus to the add button", async () => {
  const screen = await render(
    <Filters value={{ package: ["docs"], status: ["open"] }} />,
  );
  const filter = screen.getByRole("group", { name: "Status" });

  await userEvent.tab();
  await userEvent.tab();
  await expect
    .element(filter.getByRole("button", { name: "Remove" }))
    .toHaveFocus();
  await userEvent.keyboard("{Enter}");

  await expect.element(filter).not.toBeInTheDocument();
  await expect
    .element(screen.getByRole("button", { name: "Add filter" }))
    .toHaveFocus();
  await expect
    .element(screen.getByText('{"package":["docs"]}'))
    .toBeInTheDocument();
});

test("removes a filter without values when its menu closes, not before", async () => {
  const screen = await render(<Filters value={{ status: ["open"] }} />);

  await screen.getByRole("button", { name: "Status Open" }).click();
  const open = screen.getByRole("menuitemcheckbox", { name: "Open" });
  await open.click();
  await expect.element(open).not.toBeChecked();
  await expect.element(screen.getByText("{}")).toBeInTheDocument();
  await userEvent.keyboard("{Escape}");

  await expect
    .element(screen.getByRole("group", { name: "Status" }))
    .not.toBeInTheDocument();
  await expect
    .element(screen.getByRole("button", { name: "Add filter" }))
    .toHaveFocus();
});

test("picks every value of a filter, from any section", async () => {
  const screen = await render(
    <Filters
      status={{
        items: [
          { id: "active", items: statuses.slice(0, 1), textValue: "Active" },
          { id: "done", items: statuses.slice(1), textValue: "Done" },
        ],
      }}
      value={{ status: ["closed"] }}
    />,
  );

  await screen.getByRole("button", { name: "Status Closed" }).click();
  await userEvent.keyboard("{ControlOrMeta>}a{/ControlOrMeta}{Escape}");

  await expect
    .element(
      screen.getByRole("button", { name: "Status Open, Merged, Closed" }),
    )
    .toBeVisible();
});

test("allows overriding its styles with `className`", async () => {
  const screen = await render(<Filters />);
  const filters = screen.getByRole("group", { name: "Filters" });
  await expect.element(filters).toHaveClass("gap-2");

  await screen.rerender(<Filters className="gap-4" />);

  await expect.element(filters).toHaveClass("gap-4");
  await expect.element(filters).not.toHaveClass("gap-2");
});

test("gives its ref to its root element", async () => {
  const ref = createRef<HTMLDivElement>();

  const screen = await render(<Filters ref={ref} />);

  expect(ref.current).toBe(
    screen.getByRole("group", { name: "Filters" }).element(),
  );
});

test("filters by a custom date range, from a dialog", async () => {
  const screen = await render(<FilterMenuDateRange />);
  await screen.getByRole("button", { name: "Add filter" }).click();
  await screen.getByRole("menuitem", { name: "Updated" }).click();
  await screen.getByRole("menuitemradio", { name: "Custom range..." }).click();

  await expect
    .element(screen.getByRole("button", { name: "Apply" }))
    .toBeDisabled();
  await screen.getByRole("spinbutton", { name: /month, Start Date/ }).click();
  await userEvent.keyboard("0609202606182026");
  await screen.getByRole("button", { name: "Apply" }).click();

  await expect.element(screen.getByRole("dialog")).not.toBeInTheDocument();
  await screen
    .getByRole("button", { name: /^Updated Jun 9 . 18, 2026$/ })
    .click();
  await expect
    .element(screen.getByRole("menuitemradio", { name: /Jun 9 . 18, 2026/ }))
    .toBeChecked();
});
