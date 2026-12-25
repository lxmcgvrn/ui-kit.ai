import { createRef } from "react";
import { describe, expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import { Link } from "../link/link";
import {
  Disclosure,
  DisclosureButton,
  DisclosureGroup,
  DisclosurePanel,
} from "./disclosure";

const children = (
  <>
    <DisclosureButton>Details</DisclosureButton>
    <DisclosurePanel>Fixes the build.</DisclosurePanel>
  </>
);

test("shows and hides its panel when its button is pressed", async () => {
  const onExpandedChange = vi.fn();
  const screen = await render(
    <Disclosure onExpandedChange={onExpandedChange}>{children}</Disclosure>,
  );
  const button = screen.getByRole("button", { name: "Details" });
  await expect.element(button).toHaveAttribute("aria-expanded", "false");
  await expect.element(screen.getByText("Fixes the build.")).not.toBeVisible();

  await button.click();
  await expect.element(button).toHaveAttribute("aria-expanded", "true");
  await expect.element(screen.getByText("Fixes the build.")).toBeVisible();
  expect(onExpandedChange).toHaveBeenLastCalledWith(true);

  await button.click();
  await expect.element(screen.getByText("Fixes the build.")).not.toBeVisible();
  expect(onExpandedChange).toHaveBeenLastCalledWith(false);
});

test("starts open with `defaultExpanded`", async () => {
  const screen = await render(
    <Disclosure defaultExpanded>{children}</Disclosure>,
  );

  await expect.element(screen.getByText("Fixes the build.")).toBeVisible();
});

test("can't be opened when disabled", async () => {
  const screen = await render(<Disclosure isDisabled>{children}</Disclosure>);

  await expect.element(screen.getByRole("button")).toBeDisabled();
});

test("gives each part's render props to `className`", async () => {
  const screen = await render(
    <Disclosure
      className={({ isExpanded }) => (isExpanded ? "on" : "off")}
      data-testid="disclosure"
      defaultExpanded
      isDisabled
    >
      <DisclosureButton
        className={({ isDisabled }) => (isDisabled ? "on" : "off")}
      >
        Details
      </DisclosureButton>
      <DisclosurePanel
        className={({ isFocusVisibleWithin }) =>
          isFocusVisibleWithin ? "on" : "off"
        }
      >
        <Link href="/changelog">Changelog</Link>
      </DisclosurePanel>
    </Disclosure>,
  );

  await expect.element(screen.getByTestId("disclosure")).toHaveClass("on");
  await expect.element(screen.getByRole("button")).toHaveClass("on");

  await userEvent.tab();

  await expect.element(screen.getByRole("group")).toHaveClass("on");
});

test("allows overriding each part's styles with `className`", async () => {
  const parts = (className: Record<string, string> = {}) => (
    <Disclosure
      className={className.disclosure}
      data-testid="disclosure"
      defaultExpanded
    >
      <DisclosureButton className={className.button}>Details</DisclosureButton>
      <DisclosurePanel className={className.panel}>
        Fixes the build.
      </DisclosurePanel>
    </Disclosure>
  );
  const screen = await render(parts());
  const disclosure = screen.getByTestId("disclosure");
  const button = screen.getByRole("button");
  const panel = screen.getByRole("group");
  await expect.element(disclosure).toHaveClass("w-full");
  await expect.element(button).toHaveClass("w-full");
  await expect.element(panel).toHaveClass("text-sm");

  await screen.rerender(
    parts({ button: "w-fit", disclosure: "w-64", panel: "text-lg" }),
  );

  await expect.element(disclosure).toHaveClass("w-64");
  await expect.element(disclosure).not.toHaveClass("w-full");
  await expect.element(button).toHaveClass("w-fit");
  await expect.element(button).not.toHaveClass("w-full");
  await expect.element(panel).toHaveClass("text-lg");
  await expect.element(panel).not.toHaveClass("text-sm");
});

test("gives refs to each of its parts", async () => {
  const disclosure = createRef<HTMLDivElement>();
  const button = createRef<HTMLButtonElement>();
  const panel = createRef<HTMLDivElement>();

  const screen = await render(
    <Disclosure data-testid="disclosure" defaultExpanded ref={disclosure}>
      <DisclosureButton ref={button}>Details</DisclosureButton>
      <DisclosurePanel ref={panel}>Fixes the build.</DisclosurePanel>
    </Disclosure>,
  );

  expect(disclosure.current).toBe(screen.getByTestId("disclosure").element());
  expect(button.current).toBe(screen.getByRole("button").element());
  expect(panel.current).toBe(screen.getByRole("group").element());
});

describe("DisclosureGroup", () => {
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
    await expect.element(group).toHaveClass("gap-1");

    await screen.rerender(
      <DisclosureGroup className="gap-4" data-testid="group" />,
    );

    await expect.element(group).toHaveClass("gap-4");
    await expect.element(group).not.toHaveClass("gap-1");
  });

  test("gives its ref to its root element", async () => {
    const ref = createRef<HTMLDivElement>();

    const screen = await render(
      <DisclosureGroup data-testid="group" ref={ref} />,
    );

    expect(ref.current).toBe(screen.getByTestId("group").element());
  });
});
