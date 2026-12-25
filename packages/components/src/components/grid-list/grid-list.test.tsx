import type {
  Key as RACKey,
  Selection as RACSelection,
} from "react-aria-components";

import { createRef } from "react";
import { Collection as RACCollection } from "react-aria-components";
import { expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import { Button } from "../button/button";
import {
  GridList,
  GridListHeader,
  GridListItem,
  GridListItemText,
  GridListLoadMoreItem,
  GridListSection,
} from "./grid-list";

const items = ["Logo", "Notes"].map((name) => (
  <GridListItem id={name} key={name} textValue={name}>
    <GridListItemText>{name}</GridListItemText>
  </GridListItem>
));

test("moves between its rows, and the controls in them, with the arrow keys", async () => {
  const onPress = vi.fn();
  const screen = await render(
    <GridList aria-label="Files">
      <GridListItem textValue="Logo">
        <GridListItemText>Logo</GridListItemText>
        <Button onPress={onPress}>Download</Button>
      </GridListItem>
      {items[1]}
    </GridList>,
  );
  const grid = screen.getByRole("grid", { name: "Files" });

  await userEvent.tab();
  await expect.element(grid.getByRole("row", { name: "Logo" })).toHaveFocus();
  await userEvent.keyboard("{ArrowRight}{Enter}");
  expect(onPress).toHaveBeenCalledOnce();

  await userEvent.keyboard("{ArrowDown}");
  await expect.element(grid.getByRole("row", { name: "Notes" })).toHaveFocus();
});

test("selects a row with its checkbox", async () => {
  const onSelectionChange = vi.fn<(keys: RACSelection) => void>();
  const screen = await render(
    <GridList
      aria-label="Files"
      onSelectionChange={onSelectionChange}
      selectionMode="multiple"
    >
      {items}
    </GridList>,
  );

  await screen.getByRole("row", { name: "Notes" }).click();

  await expect
    .element(screen.getByRole("checkbox", { name: /Notes/ }))
    .toBeChecked();
  expect(new Set(onSelectionChange.mock.lastCall?.[0])).toEqual(
    new Set(["Notes"]),
  );
});

test.each([
  { selectionBehavior: "toggle", selectionMode: "none" },
  { selectionBehavior: "replace", selectionMode: "single" },
] as const)(
  "has no checkboxes with `selectionMode` $selectionMode and `selectionBehavior` $selectionBehavior",
  async (props) => {
    const screen = await render(
      <GridList aria-label="Files" {...props}>
        {items}
      </GridList>,
    );
    await expect
      .element(screen.getByRole("row", { name: "Logo" }))
      .toBeVisible();

    expect(screen.getByRole("checkbox").elements()).toHaveLength(0);
  },
);

test("doesn't act on a disabled row", async () => {
  const onAction = vi.fn<(key: RACKey) => void>();
  const screen = await render(
    <GridList aria-label="Files" disabledKeys={["Logo"]} onAction={onAction}>
      {items}
    </GridList>,
  );

  await screen.getByRole("row", { name: "Logo" }).click({ force: true });
  await screen.getByRole("row", { name: "Notes" }).click();

  expect(onAction).toHaveBeenCalledExactlyOnceWith("Notes");
});

test("labels a section with its header", async () => {
  const screen = await render(
    <GridList aria-label="Files">
      <GridListSection>
        <GridListHeader>Today</GridListHeader>
        {items}
      </GridListSection>
    </GridList>,
  );

  await expect
    .element(
      screen
        .getByRole("rowgroup", { name: "Today" })
        .getByRole("row", { name: "Logo" }),
    )
    .toBeVisible();
});

test("loads more rows as a user nears its end, and says so until they arrive", async () => {
  const onLoadMore = vi.fn();
  const files = Array.from({ length: 50 }, (_, id) => ({
    id,
    name: `File ${id}`,
  }));
  const list = (isLoading: boolean) => (
    <GridList aria-label="Files" style={{ height: 100, overflow: "auto" }}>
      <RACCollection items={files}>
        {({ name }) => <GridListItem textValue={name}>{name}</GridListItem>}
      </RACCollection>
      <GridListLoadMoreItem isLoading={isLoading} onLoadMore={onLoadMore}>
        Loading more
      </GridListLoadMoreItem>
    </GridList>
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

test("gives each part's render props to `className` and `children`", async () => {
  const screen = await render(
    <GridList
      aria-label="Files"
      className={({ layout }) => layout}
      disabledKeys={["Logo"]}
      layout="grid"
    >
      <GridListItem
        className={({ isDisabled }) => (isDisabled ? "on" : "off")}
        id="Logo"
        textValue="Logo"
      >
        {({ isDisabled }) => (isDisabled ? "Disabled" : "Enabled")}
      </GridListItem>
    </GridList>,
  );
  const row = screen.getByRole("row");

  await expect.element(screen.getByRole("grid")).toHaveClass("grid");
  await expect.element(row).toHaveClass("on");
  await expect.element(row).toHaveTextContent("Disabled");
});

test("allows overriding each part's styles with `className`", async () => {
  const parts = (className: Record<string, string> = {}) => (
    <GridList aria-label="Files" className={className.list}>
      <GridListSection className={className.section}>
        <GridListHeader className={className.header} data-testid="header">
          Today
        </GridListHeader>
        <GridListItem className={className.item} textValue="Logo">
          <GridListItemText className={className.text}>Logo</GridListItemText>
        </GridListItem>
      </GridListSection>
      <GridListLoadMoreItem className={className.loadMore} isLoading>
        Loading more
      </GridListLoadMoreItem>
    </GridList>
  );
  const screen = await render(parts());
  const list = screen.getByRole("grid");
  const section = screen.getByRole("rowgroup");
  const header = screen.getByTestId("header");
  const item = screen.getByRole("row", { name: "Logo" });
  const text = screen.getByText("Logo");
  const loadMore = screen.getByRole("row", { name: "Loading more" });
  await expect.element(list).toHaveClass("w-full");
  await expect.element(section).toHaveClass("not-first:mt-4");
  await expect.element(header).toHaveClass("px-3");
  await expect.element(item).toHaveClass("rounded-sm");
  await expect.element(text).toHaveClass("flex-1");
  await expect.element(loadMore).toHaveClass("text-sm");

  await screen.rerender(
    parts({
      header: "px-1",
      item: "rounded-none",
      list: "w-32",
      loadMore: "text-xs",
      section: "not-first:mt-8",
      text: "flex-none",
    }),
  );

  await expect.element(list).toHaveClass("w-32");
  await expect.element(list).not.toHaveClass("w-full");
  await expect.element(section).toHaveClass("not-first:mt-8");
  await expect.element(section).not.toHaveClass("not-first:mt-4");
  await expect.element(header).toHaveClass("px-1");
  await expect.element(header).not.toHaveClass("px-3");
  await expect.element(item).toHaveClass("rounded-none");
  await expect.element(item).not.toHaveClass("rounded-sm");
  await expect.element(text).toHaveClass("flex-none");
  await expect.element(text).not.toHaveClass("flex-1");
  await expect.element(loadMore).toHaveClass("text-xs");
  await expect.element(loadMore).not.toHaveClass("text-sm");
});

test("gives refs to each of its parts", async () => {
  const list = createRef<HTMLDivElement>();
  const section = createRef<HTMLDivElement>();
  const header = createRef<HTMLDivElement>();
  const item = createRef<HTMLDivElement>();
  const text = createRef<HTMLSpanElement>();
  const loadMore = createRef<HTMLDivElement>();

  const screen = await render(
    <GridList aria-label="Files" ref={list}>
      <GridListSection ref={section}>
        <GridListHeader data-testid="header" ref={header}>
          Today
        </GridListHeader>
        <GridListItem ref={item} textValue="Logo">
          <GridListItemText ref={text}>Logo</GridListItemText>
        </GridListItem>
      </GridListSection>
      <GridListLoadMoreItem isLoading ref={loadMore}>
        Loading more
      </GridListLoadMoreItem>
    </GridList>,
  );

  expect(list.current).toBe(screen.getByRole("grid").element());
  expect(section.current).toBe(screen.getByRole("rowgroup").element());
  expect(header.current).toBe(screen.getByTestId("header").element());
  expect(item.current).toBe(
    screen.getByRole("row", { name: "Logo" }).element(),
  );
  expect(text.current).toBe(screen.getByText("Logo").element());
  expect(loadMore.current).toBe(
    screen.getByRole("row", { name: "Loading more" }).element(),
  );
});
