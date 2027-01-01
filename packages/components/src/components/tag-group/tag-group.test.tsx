import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import { Description } from "../description/description";
import { Label } from "../label/label";
import { TagGroup, TagList, TagListItem } from "./tag-group";

const children = (
  <>
    <Label>Topics</Label>
    <TagList>
      <TagListItem id="forms">Forms</TagListItem>
      <TagListItem id="tables">Tables</TagListItem>
    </TagList>
    <Description>Filters the examples</Description>
  </>
);

test("is a list with a label and a description", async () => {
  const screen = await render(<TagGroup>{children}</TagGroup>);
  const list = screen.getByRole("grid", { name: "Topics" });

  await expect
    .element(list)
    .toHaveAccessibleDescription("Filters the examples");
  await expect.element(list.getByRole("row", { name: "Forms" })).toBeVisible();
});

test("selects the tags a user presses", async () => {
  const onSelectionChange = vi.fn();
  const screen = await render(
    <TagGroup
      defaultSelectedKeys={["forms"]}
      onSelectionChange={onSelectionChange}
      selectionMode="multiple"
    >
      {children}
    </TagGroup>,
  );
  await expect
    .element(screen.getByRole("row", { name: "Forms" }))
    .toHaveAttribute("aria-selected", "true");

  await screen.getByRole("row", { name: "Tables" }).click();

  expect(new Set(onSelectionChange.mock.lastCall?.[0])).toEqual(
    new Set(["forms", "tables"]),
  );
});

test("removes a tag with its button", async () => {
  const onRemove = vi.fn();
  const screen = await render(
    <TagGroup onRemove={onRemove}>{children}</TagGroup>,
  );

  await screen.getByRole("button", { name: "Remove Tables" }).click();

  expect(onRemove).toHaveBeenCalledExactlyOnceWith(new Set(["tables"]));
});

test("removes the focused tag with Backspace", async () => {
  const onRemove = vi.fn();
  await render(<TagGroup onRemove={onRemove}>{children}</TagGroup>);

  await userEvent.tab();
  await userEvent.keyboard("{Backspace}");

  expect(onRemove).toHaveBeenCalledExactlyOnceWith(new Set(["forms"]));
});

test("can't be selected or removed when disabled", async () => {
  const onSelectionChange = vi.fn();
  const screen = await render(
    <TagGroup
      disabledKeys={["tables"]}
      onRemove={vi.fn()}
      onSelectionChange={onSelectionChange}
      selectionMode="single"
    >
      {children}
    </TagGroup>,
  );

  await screen.getByRole("row", { name: "Tables" }).click({ force: true });

  expect(onSelectionChange).not.toHaveBeenCalled();
  await expect
    .element(screen.getByRole("button", { name: "Remove Tables" }))
    .toBeDisabled();
});

test("shows its empty state when it has no tags", async () => {
  const screen = await render(
    <TagGroup aria-label="Topics">
      <TagList renderEmptyState={() => "No topics"}>{[]}</TagList>
    </TagGroup>,
  );

  await expect.element(screen.getByText("No topics")).toBeVisible();
});

test("gives each part's render props to `className` and `children`", async () => {
  const screen = await render(
    <TagGroup
      aria-label="Topics"
      defaultSelectedKeys={["forms"]}
      selectionMode="single"
    >
      <TagList
        className={({ isEmpty }) => (isEmpty ? "empty" : "full")}
        data-testid="list"
      >
        <TagListItem
          className={({ isSelected }) => (isSelected ? "on" : "off")}
          id="forms"
          textValue="Forms"
        >
          {({ isSelected }) => (isSelected ? "Selected" : "Not selected")}
        </TagListItem>
      </TagList>
    </TagGroup>,
  );

  await expect.element(screen.getByTestId("list")).toHaveClass("full");
  await expect.element(screen.getByRole("row")).toHaveClass("on");
  await expect.element(screen.getByRole("row")).toHaveTextContent("Selected");
});

test("allows overriding each part's styles with `className`, and adds its `intent`", async () => {
  const parts = (className: Record<string, string> = {}) => (
    <TagGroup
      aria-label="Topics"
      className={className.group}
      data-testid="group"
    >
      <TagList className={className.list} data-testid="list">
        <TagListItem className={className.item} intent="success">
          Forms
        </TagListItem>
      </TagList>
    </TagGroup>
  );
  const screen = await render(parts());
  const group = screen.getByTestId("group");
  const list = screen.getByTestId("list");
  const item = screen.getByRole("row");
  await expect.element(group).toHaveClass("w-full");
  await expect.element(list).toHaveClass("gap-1.5");
  await expect.element(item).toHaveClass("px-3");

  await screen.rerender(parts({ group: "w-64", item: "px-6", list: "gap-4" }));

  await expect.element(group).toHaveClass("w-64");
  await expect.element(group).not.toHaveClass("w-full");
  await expect.element(list).toHaveClass("gap-4");
  await expect.element(list).not.toHaveClass("gap-1.5");
  await expect.element(item).toHaveClass("px-6");
  await expect.element(item).not.toHaveClass("px-3");
  await expect.element(item).toHaveClass("intent-success");
});

test("gives refs to each of its parts", async () => {
  const group = createRef<HTMLDivElement>();
  const list = createRef<HTMLDivElement>();
  const item = createRef<HTMLDivElement>();

  const screen = await render(
    <TagGroup aria-label="Topics" data-testid="group" ref={group}>
      <TagList data-testid="list" ref={list}>
        <TagListItem ref={item}>Forms</TagListItem>
      </TagList>
    </TagGroup>,
  );

  expect(group.current).toBe(screen.getByTestId("group").element());
  expect(list.current).toBe(screen.getByTestId("list").element());
  expect(item.current).toBe(screen.getByRole("row").element());
});
