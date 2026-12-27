import { expect, test } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import {
  Tree,
  TreeItem,
  TreeItemContent,
  TreeItemText,
} from "../components/tree/tree";
import "../test/screenshot.css";

test("keeps the page still when the arrow keys reach it", async () => {
  const screen = await render(
    <div className="pt-[100vh] pb-[300vh]">
      <Tree aria-label="Files" selectionMode="multiple">
        <TreeItem textValue="index.ts">
          <TreeItemContent>
            <TreeItemText>index.ts</TreeItemText>
          </TreeItemContent>
        </TreeItem>
      </Tree>
    </div>,
  );
  await userEvent.tab();
  await expect.element(screen.getByRole("row")).toHaveFocus();
  const { scrollY } = window;

  await userEvent.keyboard("{ArrowRight}");

  await expect.element(screen.getByRole("checkbox")).toHaveFocus();
  expect(window.scrollY).toBe(scrollY);
});
