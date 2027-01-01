import type { Selection as RACSelection } from "react-aria-components";

import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import { RouterProvider } from "../router-provider/router-provider";
import TableOnAction from "./examples/on-action";
import {
  Cell,
  Column,
  ResizableTableContainer,
  Row,
  Table,
  TableBody,
  TableHeader,
} from "./table";

const children = (
  <>
    <TableHeader>
      <Column isRowHeader>Name</Column>
    </TableHeader>
    <TableBody>
      <Row id="apple">
        <Cell>Apple</Cell>
      </Row>
      <Row id="pear">
        <Cell>Pear</Cell>
      </Row>
    </TableBody>
  </>
);

test("selects a row with its checkbox, and every row with the header's", async () => {
  const onSelectionChange = vi.fn<(keys: RACSelection) => void>();
  const screen = await render(
    <Table
      aria-label="Fruit"
      onSelectionChange={onSelectionChange}
      selectionMode="multiple"
    >
      {children}
    </Table>,
  );
  const all = screen.getByRole("checkbox", { name: "Select All" });
  const pear = screen.getByRole("checkbox", { name: "Select Pear" });
  const apple = screen.getByRole("checkbox", { name: "Select Apple" });

  pear.element().focus();
  await userEvent.keyboard(" ");
  await expect.element(pear).toBeChecked();
  await expect.element(apple).not.toBeChecked();
  await expect.element(all).toBePartiallyChecked();
  expect(new Set(onSelectionChange.mock.lastCall?.[0])).toEqual(
    new Set(["pear"]),
  );

  all.element().focus();
  await userEvent.keyboard(" ");
  await expect.element(apple).toBeChecked();
  await expect.element(all).toBeChecked();
  expect(onSelectionChange).toHaveBeenLastCalledWith("all");
});

test("has a checkbox for each row, but none in the header, when only one can be selected", async () => {
  const screen = await render(
    <Table aria-label="Fruit" selectionMode="single">
      {children}
    </Table>,
  );

  await expect.element(screen.getByRole("checkbox")).toHaveLength(2);
});

test("has no checkboxes when rows can't be selected", async () => {
  const screen = await render(<Table aria-label="Fruit">{children}</Table>);

  await expect.element(screen.getByRole("checkbox")).toHaveLength(0);
});

test("calls a row's `onAction` when it's pressed", async () => {
  const onAction = vi.fn();
  const screen = await render(
    <Table aria-label="Fruit">
      <TableHeader>
        <Column isRowHeader>Name</Column>
      </TableHeader>
      <TableBody>
        <Row onAction={onAction}>
          <Cell>Apple</Cell>
        </Row>
      </TableBody>
    </Table>,
  );

  await screen.getByRole("row", { name: "Apple" }).click();
  expect(onAction).toHaveBeenCalledOnce();

  await userEvent.keyboard("{Enter}");
  expect(onAction).toHaveBeenCalledTimes(2);
});

test("opens a row's `href` when it's pressed", async () => {
  const navigate = vi.fn<(path: string) => void>();
  const screen = await render(
    <RouterProvider navigate={navigate}>
      <Table aria-label="Fruit">
        <TableHeader>
          <Column isRowHeader>Name</Column>
        </TableHeader>
        <TableBody>
          <Row href="/apple">
            <Cell>Apple</Cell>
          </Row>
        </TableBody>
      </Table>
    </RouterProvider>,
  );

  await screen.getByRole("row", { name: "Apple" }).click();

  expect(navigate.mock.lastCall?.[0]).toBe("/apple");
});

test("shows a row's details in a dialog, in its action example", async () => {
  const screen = await render(<TableOnAction />);
  const cell = screen.getByRole("gridcell", { name: "2025-06-15" });

  await cell.click();
  await expect
    .element(screen.getByRole("dialog", { name: "0.0.14" }))
    .toBeVisible();
  await userEvent.keyboard("{Escape}");

  await expect.element(cell).toHaveFocus();
});

test("sorts by a column when its header is pressed", async () => {
  const onSortChange = vi.fn();
  const screen = await render(
    <Table
      aria-label="Fruit"
      onSortChange={onSortChange}
      sortDescriptor={{ column: "name", direction: "ascending" }}
    >
      <TableHeader>
        <Column allowsSorting id="name" isRowHeader>
          Name
        </Column>
        <Column id="color">Color</Column>
      </TableHeader>
      <TableBody>
        <Row>
          <Cell>Apple</Cell>
          <Cell>Red</Cell>
        </Row>
      </TableBody>
    </Table>,
  );
  const name = screen.getByRole("columnheader", { name: "Name" });
  await expect.element(name).toHaveAttribute("aria-sort", "ascending");
  await expect
    .element(screen.getByRole("columnheader", { name: "Color" }))
    .not.toHaveAttribute("aria-sort");

  await name.click();

  expect(onSortChange).toHaveBeenCalledExactlyOnceWith({
    column: "name",
    direction: "descending",
  });
});

test("shows a placeholder in place of the content of a cell with `showSkeleton`", async () => {
  const screen = await render(
    <Table aria-label="Fruit">
      <TableHeader>
        <Column isRowHeader>Name</Column>
      </TableHeader>
      <TableBody>
        <Row>
          <Cell showSkeleton>Apple</Cell>
        </Row>
      </TableBody>
    </Table>,
  );

  await expect.element(screen.getByRole("rowheader")).toHaveTextContent("");
  expect(screen.getByRole("rowheader").element().childElementCount).toBe(1);
});

test("titles a column by its children, or its `textValue` without any", async () => {
  const screen = await render(
    <Table aria-label="Fruit">
      <TableHeader>
        <Column isRowHeader textValue="Name" />
        <Column>
          {({ allowsSorting }) => (allowsSorting ? "Sortable" : "Color")}
        </Column>
      </TableHeader>
      <TableBody>{[]}</TableBody>
    </Table>,
  );

  await expect
    .element(screen.getByRole("columnheader", { name: "Name" }))
    .toBeVisible();
  await expect
    .element(screen.getByRole("columnheader", { name: "Color" }))
    .toBeVisible();
});

test("has a cell for each of its `columns`", async () => {
  const columns = [{ id: "name" }, { id: "color" }];
  const screen = await render(
    <Table aria-label="Fruit">
      <TableHeader columns={columns}>
        {({ id }) => <Column isRowHeader={id === "name"}>{id}</Column>}
      </TableHeader>
      <TableBody items={[{ color: "Red", id: 1, name: "Apple" }]}>
        {(item) => (
          <Row columns={columns}>
            {({ id }) => <Cell>{item[id as "color" | "name"]}</Cell>}
          </Row>
        )}
      </TableBody>
    </Table>,
  );

  await expect.element(screen.getByRole("columnheader")).toHaveLength(2);
  await expect
    .element(screen.getByRole("rowheader"))
    .toHaveTextContent("Apple");
  await expect.element(screen.getByRole("gridcell")).toHaveTextContent("Red");
});

test("gives each part's render props to `className`", async () => {
  const screen = await render(
    <Table
      aria-label="Fruit"
      className={({ state }) => (state.selectionManager.isEmpty ? "off" : "on")}
      selectedKeys={["apple"]}
      selectionMode="single"
    >
      <TableHeader>
        <Column
          allowsSorting
          className={({ allowsSorting }) => (allowsSorting ? "on" : "off")}
          isRowHeader
        >
          Name
        </Column>
      </TableHeader>
      <TableBody>
        <Row
          className={({ isSelected }) => (isSelected ? "on" : "off")}
          id="apple"
        >
          <Cell className={({ isSelected }) => (isSelected ? "on" : "off")}>
            Apple
          </Cell>
        </Row>
      </TableBody>
    </Table>,
  );

  await expect.element(screen.getByRole("grid")).toHaveClass("on");
  // The element inside the column that takes its `className` has no role.
  expect(
    screen
      .getByRole("columnheader", { name: "Name" })
      .element()
      .querySelector(".on"),
  ).toBeInTheDocument();
  await expect
    .element(screen.getByRole("row", { name: "Apple" }))
    .toHaveClass("on");
  await expect.element(screen.getByRole("rowheader")).toHaveClass("on");
});

test("allows overriding each part's styles with `className`", async () => {
  const parts = (className: Record<string, string> = {}) => (
    <ResizableTableContainer
      className={className.container}
      data-testid="container"
    >
      <Table aria-label="Fruit" className={className.table}>
        <TableHeader>
          <Column className={className.column} isRowHeader>
            Name
          </Column>
        </TableHeader>
        <TableBody>
          <Row className={className.row}>
            <Cell className={className.cell}>Apple</Cell>
          </Row>
        </TableBody>
      </Table>
    </ResizableTableContainer>
  );
  const screen = await render(parts());
  const container = screen.getByTestId("container");
  const table = screen.getByRole("grid");
  const column = screen.getByRole("columnheader");
  const row = screen.getByRole("row", { name: "Apple" });
  const cell = screen.getByRole("rowheader");
  await expect.element(container).toHaveClass("w-full");
  await expect.element(table).toHaveClass("w-full");
  // The element inside the column that takes its `className` has no role.
  expect(column.element().querySelector(".px-4")).toBeInTheDocument();
  await expect.element(row).toHaveClass("w-full");
  await expect.element(cell).toHaveClass("px-4");

  await screen.rerender(
    parts({
      cell: "px-2",
      column: "px-2",
      container: "w-64",
      row: "w-fit",
      table: "w-fit",
    }),
  );

  await expect.element(container).toHaveClass("w-64");
  await expect.element(container).not.toHaveClass("w-full");
  await expect.element(table).toHaveClass("w-fit");
  await expect.element(table).not.toHaveClass("w-full");
  expect(column.element().querySelector(".px-2")).toBeInTheDocument();
  expect(column.element().querySelector(".px-4")).not.toBeInTheDocument();
  await expect.element(row).toHaveClass("w-fit");
  await expect.element(row).not.toHaveClass("w-full");
  await expect.element(cell).toHaveClass("px-2");
  await expect.element(cell).not.toHaveClass("px-4");
});

test("gives refs to each of its parts", async () => {
  const container = createRef<HTMLDivElement>();
  const table = createRef<HTMLTableElement>();
  const header = createRef<HTMLTableSectionElement>();
  const column = createRef<HTMLTableCellElement>();
  const body = createRef<HTMLTableSectionElement>();
  const row = createRef<HTMLTableRowElement>();
  const cell = createRef<HTMLTableCellElement>();

  const screen = await render(
    <ResizableTableContainer data-testid="container" ref={container}>
      <Table aria-label="Fruit" ref={table}>
        <TableHeader ref={header}>
          <Column ref={column}>Color</Column>
          <Column isRowHeader>Name</Column>
        </TableHeader>
        <TableBody ref={body}>
          <Row ref={row}>
            <Cell ref={cell}>Red</Cell>
            <Cell>Apple</Cell>
          </Row>
        </TableBody>
      </Table>
    </ResizableTableContainer>,
  );

  expect(container.current).toBe(screen.getByTestId("container").element());
  expect(table.current).toBe(screen.getByRole("grid").element());
  expect(header.current).toBe(screen.getByRole("rowgroup").nth(0).element());
  expect(column.current).toBe(
    screen.getByRole("columnheader", { name: "Color" }).element(),
  );
  expect(body.current).toBe(screen.getByRole("rowgroup").nth(1).element());
  expect(row.current).toBe(
    screen.getByRole("row", { name: "Apple" }).element(),
  );
  expect(cell.current).toBe(screen.getByRole("gridcell").element());
});
