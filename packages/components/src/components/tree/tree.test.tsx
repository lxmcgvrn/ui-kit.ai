import type { Selection as RACSelection } from "react-aria-components";

import { createRef } from "react";
import { Collection as RACCollection } from "react-aria-components";
import { expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import {
  Tree,
  TreeHeader,
  TreeItem,
  TreeItemContent,
  TreeItemText,
  TreeLoadMoreItem,
  TreeSection,
} from "./tree";

const items = (
  <TreeItem id="src" textValue="src">
    <TreeItemContent>
      <TreeItemText>src</TreeItemText>
    </TreeItemContent>
    <TreeItem id="index.ts" textValue="index.ts">
      <TreeItemContent>
        <TreeItemText>index.ts</TreeItemText>
      </TreeItemContent>
    </TreeItem>
  </TreeItem>
);

test("folds a row with its chevron, or with the arrow keys", async () => {
  const screen = await render(<Tree aria-label="Files">{items}</Tree>);
  const tree = screen.getByRole("treegrid", { name: "Files" });
  const folder = tree.getByRole("row", { name: "src" });
  const file = tree.getByRole("row", { name: "index.ts" });
  await expect.element(folder).toHaveAttribute("aria-expanded", "false");
  await expect.element(file).not.toBeInTheDocument();

  await userEvent.tab();
  await userEvent.keyboard("{ArrowRight}");
  await expect.element(file).toHaveAttribute("aria-level", "2");
  expect(file.getByRole("button").elements()).toHaveLength(0);

  await folder.getByRole("button").click();
  await expect.element(file).not.toBeInTheDocument();
});

test("selects a row with its checkbox", async () => {
  const onSelectionChange = vi.fn<(keys: RACSelection) => void>();
  const screen = await render(
    <Tree
      aria-label="Files"
      onSelectionChange={onSelectionChange}
      selectionMode="multiple"
    >
      {items}
    </Tree>,
  );

  await screen.getByText("src").click();

  await expect
    .element(screen.getByRole("checkbox", { name: /src/ }))
    .toBeChecked();
  expect(new Set(onSelectionChange.mock.lastCall?.[0])).toEqual(
    new Set(["src"]),
  );
});

test("can't open a disabled row", async () => {
  const screen = await render(
    <Tree aria-label="Files" disabledKeys={["src"]}>
      {items}
    </Tree>,
  );

  await expect.element(screen.getByRole("button")).toBeDisabled();
});

test("labels a section with its header", async () => {
  const screen = await render(
    <Tree aria-label="Files">
      <TreeSection>
        <TreeHeader>Project</TreeHeader>
        {items}
      </TreeSection>
    </Tree>,
  );

  await expect
    .element(
      screen
        .getByRole("rowgroup", { name: "Project" })
        .getByRole("row", { name: "src" }),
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
    <Tree aria-label="Files" style={{ height: 100, overflow: "auto" }}>
      <RACCollection items={files}>
        {({ name }) => (
          <TreeItem textValue={name}>
            <TreeItemContent>{name}</TreeItemContent>
          </TreeItem>
        )}
      </RACCollection>
      <TreeLoadMoreItem isLoading={isLoading} onLoadMore={onLoadMore}>
        Loading more
      </TreeLoadMoreItem>
    </Tree>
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
    <Tree
      aria-label="Files"
      className={({ selectionMode }) => selectionMode}
      selectionMode="single"
    >
      <TreeItem
        className={({ level }) => `level-${level}`}
        id="src"
        textValue="src"
      >
        <TreeItemContent>
          <TreeItemText>src</TreeItemText>
        </TreeItemContent>
      </TreeItem>
    </Tree>,
  );

  await expect.element(screen.getByRole("treegrid")).toHaveClass("single");
  await expect.element(screen.getByRole("row")).toHaveClass("level-1");
});

test("allows overriding each part's styles with `className`", async () => {
  const parts = (className: Record<string, string> = {}) => (
    <Tree aria-label="Files" className={className.tree}>
      <TreeSection className={className.section}>
        <TreeHeader className={className.header} data-testid="header">
          Project
        </TreeHeader>
        <TreeItem className={className.item} textValue="src">
          <TreeItemContent>
            <TreeItemText className={className.text}>src</TreeItemText>
          </TreeItemContent>
        </TreeItem>
      </TreeSection>
      <TreeLoadMoreItem className={className.loadMore} isLoading>
        Loading more
      </TreeLoadMoreItem>
    </Tree>
  );
  const screen = await render(parts());
  const tree = screen.getByRole("treegrid");
  const section = screen.getByRole("rowgroup");
  const header = screen.getByTestId("header");
  const item = screen.getByRole("row", { name: "src" });
  const text = screen.getByText("src");
  const loadMore = screen.getByRole("row", { name: "Loading more" });
  await expect.element(tree).toHaveClass("w-full");
  await expect.element(section).toHaveClass("not-first:mt-4");
  await expect.element(header).toHaveClass("px-3");
  await expect.element(item).toHaveClass("rounded-sm");
  await expect.element(text).toHaveClass("flex-1");
  await expect.element(loadMore).toHaveClass("text-sm");

  await screen.rerender(
    parts({
      header: "px-1",
      item: "rounded-none",
      loadMore: "text-xs",
      section: "not-first:mt-8",
      text: "flex-none",
      tree: "w-32",
    }),
  );

  await expect.element(tree).toHaveClass("w-32");
  await expect.element(tree).not.toHaveClass("w-full");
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
  const tree = createRef<HTMLDivElement>();
  const section = createRef<HTMLDivElement>();
  const header = createRef<HTMLDivElement>();
  const item = createRef<HTMLDivElement>();
  const text = createRef<HTMLSpanElement>();
  const loadMore = createRef<HTMLDivElement>();

  const screen = await render(
    <Tree aria-label="Files" ref={tree}>
      <TreeSection ref={section}>
        <TreeHeader data-testid="header" ref={header}>
          Project
        </TreeHeader>
        <TreeItem ref={item} textValue="src">
          <TreeItemContent>
            <TreeItemText ref={text}>src</TreeItemText>
          </TreeItemContent>
        </TreeItem>
      </TreeSection>
      <TreeLoadMoreItem isLoading ref={loadMore}>
        Loading more
      </TreeLoadMoreItem>
    </Tree>,
  );

  expect(tree.current).toBe(screen.getByRole("treegrid").element());
  expect(section.current).toBe(screen.getByRole("rowgroup").element());
  expect(header.current).toBe(screen.getByTestId("header").element());
  expect(item.current).toBe(screen.getByRole("row", { name: "src" }).element());
  expect(text.current).toBe(screen.getByText("src").element());
  expect(loadMore.current).toBe(
    screen.getByRole("row", { name: "Loading more" }).element(),
  );
});
