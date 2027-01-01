import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";

import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from "../disclosure/disclosure";
import { DisclosureGroup } from "./disclosure-group";

const children = (
  <>
    <Disclosure id="react">
      <DisclosureButton>React</DisclosureButton>
      <DisclosurePanel>Version 19</DisclosurePanel>
    </Disclosure>
    <Disclosure id="tailwind">
      <DisclosureButton>Tailwind</DisclosureButton>
      <DisclosurePanel>Version 4</DisclosurePanel>
    </Disclosure>
  </>
);

test("closes one disclosure when another opens", async () => {
  const onExpandedChange = vi.fn();
  const screen = await render(
    <DisclosureGroup
      defaultExpandedKeys={["react"]}
      onExpandedChange={onExpandedChange}
    >
      {children}
    </DisclosureGroup>,
  );
  await expect.element(screen.getByText("Version 19")).toBeVisible();

  await screen.getByRole("button", { name: "Tailwind" }).click();

  await expect.element(screen.getByText("Version 4")).toBeVisible();
  await expect.element(screen.getByText("Version 19")).not.toBeVisible();
  expect(onExpandedChange).toHaveBeenCalledExactlyOnceWith(
    new Set(["tailwind"]),
  );
});

test("keeps several open with `allowsMultipleExpanded`", async () => {
  const screen = await render(
    <DisclosureGroup allowsMultipleExpanded defaultExpandedKeys={["react"]}>
      {children}
    </DisclosureGroup>,
  );

  await screen.getByRole("button", { name: "Tailwind" }).click();

  await expect.element(screen.getByText("Version 4")).toBeVisible();
  await expect.element(screen.getByText("Version 19")).toBeVisible();
});

test("disables its disclosures with `isDisabled`", async () => {
  const screen = await render(
    <DisclosureGroup isDisabled>{children}</DisclosureGroup>,
  );

  await expect
    .element(screen.getByRole("button", { name: "React" }))
    .toBeDisabled();
});

test("gives its render props to `className` and `children`", async () => {
  const screen = await render(
    <DisclosureGroup
      className={({ isDisabled }) => (isDisabled ? "on" : "off")}
      data-testid="group"
      isDisabled
    >
      {({ isDisabled }) => (isDisabled ? "Disabled" : "Enabled")}
    </DisclosureGroup>,
  );
  const group = screen.getByTestId("group");

  await expect.element(group).toHaveTextContent("Disabled");
  await expect.element(group).toHaveClass("on");
});

test("allows overriding its styles with `className`", async () => {
  const screen = await render(<DisclosureGroup data-testid="group" />);
  const group = screen.getByTestId("group");
  await expect.element(group).toHaveClass("w-full");

  await screen.rerender(
    <DisclosureGroup className="w-64" data-testid="group" />,
  );

  await expect.element(group).toHaveClass("w-64");
  await expect.element(group).not.toHaveClass("w-full");
});

test("gives its ref to its root element", async () => {
  const ref = createRef<HTMLDivElement>();

  const screen = await render(
    <DisclosureGroup data-testid="group" ref={ref} />,
  );

  expect(ref.current).toBe(screen.getByTestId("group").element());
});
