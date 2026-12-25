import type { Key as RACKey } from "react-aria-components";

import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import { Button } from "../button/button";
import WizardForms from "./examples/forms";
import {
  Wizard,
  WizardPanel,
  WizardPanels,
  WizardStep,
  WizardStepList,
} from "./wizard";

const children = (
  <>
    <WizardStepList aria-label="Get started">
      <WizardStep id="install">Install</WizardStep>
      <WizardStep id="theme">Theme</WizardStep>
      <WizardStep id="build">Build</WizardStep>
    </WizardStepList>
    <WizardPanels>
      <WizardPanel id="install">Add the package</WizardPanel>
      <WizardPanel id="theme">Import the theme</WizardPanel>
      <WizardPanel id="build">Copy an example</WizardPanel>
    </WizardPanels>
    <Button slot="previous">Back</Button>
    <Button slot="next">Next</Button>
  </>
);

test("moves through its steps with its buttons, and completes each one", async () => {
  const onSelectionChange = vi.fn<(key: RACKey) => void>();
  const screen = await render(
    <Wizard onSelectionChange={onSelectionChange}>{children}</Wizard>,
  );
  const back = screen.getByRole("button", { name: "Back" });
  await expect.element(back).toBeDisabled();
  await expect.element(screen.getByText("1")).toBeVisible();

  await screen.getByRole("button", { name: "Next" }).click();

  expect(onSelectionChange).toHaveBeenLastCalledWith("theme");
  await expect.element(screen.getByText("Import the theme")).toBeVisible();
  await expect.element(screen.getByText("1")).not.toBeInTheDocument();

  await back.click();
  await expect.element(screen.getByText("Add the package")).toBeVisible();
});

test("goes back to a completed step, but not on to one that isn't", async () => {
  const screen = await render(
    <Wizard defaultSelectedKey="theme">{children}</Wizard>,
  );
  await expect
    .element(screen.getByRole("tab", { name: /Build/ }))
    .toHaveAttribute("aria-disabled", "true");

  await screen.getByRole("tab", { name: /Install/ }).click();

  await expect.element(screen.getByText("Add the package")).toBeVisible();
});

test("stays on a step until its form is valid, and keeps what was typed", async () => {
  const screen = await render(<WizardForms />);
  const name = screen.getByRole("textbox", { name: "Name" });

  await screen
    .getByRole("tabpanel", { name: /Name/ })
    .getByRole("button", { name: "Next" })
    .click();
  await expect.element(name).toHaveFocus();
  await expect.element(name).toBeInvalid();

  await name.fill("Website redesign");
  await userEvent.keyboard("{Enter}");
  await expect
    .element(screen.getByRole("textbox", { name: "Website" }))
    .toBeVisible();

  await screen.getByRole("tab", { name: /Name/ }).click();
  await expect.element(name).toHaveValue("Website redesign");
});

test("gives each part's render props to `className` and `children`", async () => {
  const screen = await render(
    <Wizard
      className={({ orientation }) => orientation}
      data-testid="wizard"
      orientation="vertical"
    >
      <WizardStepList
        aria-label="Get started"
        className={({ orientation }) => orientation}
      >
        <WizardStep
          className={({ isCurrent }) => (isCurrent ? "on" : "off")}
          id="install"
        >
          {({ isCurrent }) => (isCurrent ? "Now" : "Later")}
        </WizardStep>
      </WizardStepList>
      <WizardPanels>
        <WizardPanel
          className={({ isInert }) => (isInert ? "off" : "on")}
          id="install"
        >
          {({ isInert }) => (isInert ? "Hidden" : "Shown")}
        </WizardPanel>
      </WizardPanels>
    </Wizard>,
  );
  const step = screen.getByRole("tab");
  const panel = screen.getByRole("tabpanel");

  await expect.element(screen.getByTestId("wizard")).toHaveClass("vertical");
  await expect.element(screen.getByRole("tablist")).toHaveClass("vertical");
  await expect.element(step).toHaveClass("on");
  await expect.element(step).toMatchTextContent("Now");
  await expect.element(panel).toHaveClass("on");
  await expect.element(panel).toHaveTextContent("Shown");
});

test("allows overriding each part's styles with `className`", async () => {
  const parts = (className: Record<string, string> = {}) => (
    <Wizard className={className.wizard} data-testid="wizard">
      <WizardStepList aria-label="Get started" className={className.list}>
        <WizardStep className={className.step} id="install">
          Install
        </WizardStep>
      </WizardStepList>
      <WizardPanels className={className.panels} data-testid="panels">
        <WizardPanel className={className.panel} id="install">
          Add the package
        </WizardPanel>
      </WizardPanels>
    </Wizard>
  );
  const screen = await render(parts());
  const wizard = screen.getByTestId("wizard");
  const list = screen.getByRole("tablist");
  const step = screen.getByRole("tab");
  const panels = screen.getByTestId("panels");
  const panel = screen.getByRole("tabpanel");
  await expect.element(wizard).toHaveClass("gap-4");
  await expect.element(list).toHaveClass("gap-2");
  await expect.element(step).toHaveClass("pt-2");
  await expect.element(panels).toHaveClass("flex-1");
  await expect.element(panel).toHaveClass("rounded-sm");

  await screen.rerender(
    parts({
      list: "gap-4",
      panel: "rounded-none",
      panels: "flex-none",
      step: "pt-4",
      wizard: "gap-8",
    }),
  );

  await expect.element(wizard).toHaveClass("gap-8");
  await expect.element(wizard).not.toHaveClass("gap-4");
  await expect.element(list).toHaveClass("gap-4");
  await expect.element(list).not.toHaveClass("gap-2");
  await expect.element(step).toHaveClass("pt-4");
  await expect.element(step).not.toHaveClass("pt-2");
  await expect.element(panels).toHaveClass("flex-none");
  await expect.element(panels).not.toHaveClass("flex-1");
  await expect.element(panel).toHaveClass("rounded-none");
  await expect.element(panel).not.toHaveClass("rounded-sm");
});

test("gives refs to each of its parts", async () => {
  const wizard = createRef<HTMLDivElement>();
  const list = createRef<HTMLDivElement>();
  const step = createRef<HTMLDivElement>();
  const panels = createRef<HTMLDivElement>();
  const panel = createRef<HTMLDivElement>();

  const screen = await render(
    <Wizard data-testid="wizard" ref={wizard}>
      <WizardStepList aria-label="Get started" ref={list}>
        <WizardStep id="install" ref={step}>
          Install
        </WizardStep>
      </WizardStepList>
      <WizardPanels data-testid="panels" ref={panels}>
        <WizardPanel id="install" ref={panel}>
          Add the package
        </WizardPanel>
      </WizardPanels>
    </Wizard>,
  );

  expect(wizard.current).toBe(screen.getByTestId("wizard").element());
  expect(list.current).toBe(screen.getByRole("tablist").element());
  expect(step.current).toBe(screen.getByRole("tab").element());
  expect(panels.current).toBe(screen.getByTestId("panels").element());
  expect(panel.current).toBe(screen.getByRole("tabpanel").element());
});
