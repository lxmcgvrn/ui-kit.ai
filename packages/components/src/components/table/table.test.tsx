import type { Selection as RACSelection } from "react-aria-components";

import { createRef } from "react";
import { Collection as RACCollection } from "react-aria-components";
import { expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import {
  Cell,
  Column,
  ResizableTableContainer,
  Row,
  Table,
  TableBody,
  TableFooter,
  TableHeader,
  TableLoadMoreItem,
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

  // Each checkbox is under its own icon, so pressing one has to be forced.
  await pear.click({ force: true });
  await expect.element(pear).toBeChecked();
  await expect.element(apple).not.toBeChecked();
  await expect.element(all).toBePartiallyChecked();
  expect(new Set(onSelectionChange.mock.lastCall?.[0])).toEqual(
    new Set(["pear"]),
  );

  await all.click({ force: true });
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
  const name = screen.getByRole("columnheader", { name: /^Name/ });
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

test("resizes a column with `allowsResizing` by its edge", async () => {
  const onResizeEnd = vi.fn();
  const screen = await render(
    <ResizableTableContainer onResizeEnd={onResizeEnd} style={{ width: 400 }}>
      <Table aria-label="Fruit">
        <TableHeader>
          <Column allowsResizing id="name" isRowHeader>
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
      </Table>
    </ResizableTableContainer>,
  );
  const column = screen.getByRole("columnheader", { name: /^Name/ });
  await expect.element(column).toHaveStyle({ width: "200px" });
  expect(screen.getByRole("slider").elements()).toHaveLength(1);

  await userEvent.tab();
  await userEvent.keyboard("{ArrowUp}{ArrowRight}{Enter}{ArrowRight}{Enter}");

  await expect.element(column).toHaveStyle({ width: "210px" });
  expect(onResizeEnd).toHaveBeenCalledOnce();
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

test("loads more rows as a user nears its end, and says so until they arrive", async () => {
  const onLoadMore = vi.fn();
  const files = Array.from({ length: 50 }, (_, id) => ({
    id,
    name: `File ${id}`,
  }));
  const list = (isLoading: boolean) => (
    <div style={{ height: 100, overflow: "auto" }}>
      <Table aria-label="Files">
        <TableHeader>
          <Column isRowHeader>Name</Column>
        </TableHeader>
        <TableBody>
          <RACCollection items={files}>
            {({ name }) => (
              <Row>
                <Cell>{name}</Cell>
              </Row>
            )}
          </RACCollection>
          <TableLoadMoreItem isLoading={isLoading} onLoadMore={onLoadMore}>
            Loading more
          </TableLoadMoreItem>
        </TableBody>
      </Table>
    </div>
  );
  const screen = await render(list(false));
  const loadMore = screen.getByRole("row", { name: "Loading more" });

  await userEvent.tab();
  await userEvent.keyboard("{End}");
  await vi.waitFor(() => {
    expect(onLoadMore).toHaveBeenCalled();
  });
  await expect.element(loadMore).not.toBeInTheDocument();

  await screen.rerender(list(true));
  await expect.element(loadMore).toBeVisible();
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
          <TableLoadMoreItem className={className.loadMore} isLoading>
            Loading more
          </TableLoadMoreItem>
        </TableBody>
        <TableFooter className={className.footer} data-testid="footer">
          <Row>
            <Cell>Total</Cell>
          </Row>
        </TableFooter>
      </Table>
    </ResizableTableContainer>
  );
  const screen = await render(parts());
  const container = screen.getByTestId("container");
  const table = screen.getByRole("grid");
  const column = screen.getByRole("columnheader");
  const footer = screen.getByTestId("footer");
  const row = screen.getByRole("row", { name: "Apple" });
  const cell = screen.getByRole("rowheader", { name: "Apple" });
  const loadMore = screen.getByRole("row", { name: "Loading more" });
  await expect.element(container).toHaveClass("w-full");
  await expect.element(table).toHaveClass("w-full");
  // The element inside the column that takes its `className` has no role.
  expect(column.element().querySelector(".px-4")).toBeInTheDocument();
  await expect.element(row).toHaveClass("w-full");
  await expect.element(cell).toHaveClass("px-4");
  await expect.element(loadMore).toHaveClass("text-sm");
  await expect.element(footer).toHaveClass("font-medium");

  await screen.rerender(
    parts({
      cell: "px-2",
      column: "px-2",
      container: "w-64",
      footer: "font-bold",
      loadMore: "text-xs",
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
  await expect.element(loadMore).toHaveClass("text-xs");
  await expect.element(loadMore).not.toHaveClass("text-sm");
  await expect.element(footer).toHaveClass("font-bold");
  await expect.element(footer).not.toHaveClass("font-medium");
});

test("gives refs to each of its parts", async () => {
  const container = createRef<HTMLDivElement>();
  const table = createRef<HTMLTableElement>();
  const header = createRef<HTMLTableSectionElement>();
  const column = createRef<HTMLTableCellElement>();
  const body = createRef<HTMLTableSectionElement>();
  const footer = createRef<HTMLTableSectionElement>();
  const row = createRef<HTMLTableRowElement>();
  const cell = createRef<HTMLTableCellElement>();
  const loadMore = createRef<HTMLTableRowElement>();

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
          <TableLoadMoreItem isLoading ref={loadMore}>
            Loading more
          </TableLoadMoreItem>
        </TableBody>
        <TableFooter ref={footer}>
          <Row>
            <Cell>Total</Cell>
            <Cell />
          </Row>
        </TableFooter>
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
  expect(cell.current).toBe(
    screen.getByRole("gridcell", { name: "Red" }).element(),
  );
  expect(loadMore.current).toBe(
    screen.getByRole("row", { name: "Loading more" }).element(),
  );
  expect(footer.current).toBe(screen.getByRole("rowgroup").nth(2).element());
});
