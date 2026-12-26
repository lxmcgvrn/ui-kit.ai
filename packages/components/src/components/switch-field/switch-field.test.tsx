import { createRef } from "react";
import { describe, expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import { Button } from "../button/button";
import { Description } from "../description/description";
import { FieldError } from "../field-error/field-error";
import SwitchFieldWithConform from "./examples/with-conform";
import SwitchFieldWithFormik from "./examples/with-formik";
import SwitchFieldWithFormisch from "./examples/with-formisch";
import SwitchFieldWithReactHookForm from "./examples/with-react-hook-form";
import SwitchFieldWithTanStackForm from "./examples/with-tanstack-form";
import { SwitchButton, SwitchField } from "./switch-field";

test("turns on and off when its label is clicked", async () => {
  const onChange = vi.fn();
  const screen = await render(
    <SwitchField onChange={onChange}>
      <SwitchButton>Newsletter</SwitchButton>
    </SwitchField>,
  );
  const control = screen.getByRole("switch", { name: "Newsletter" });
  const label = screen.getByText("Newsletter");

  await label.click();
  await expect.element(control).toBeChecked();

  await label.click();
  await expect.element(control).not.toBeChecked();
  expect(onChange.mock.calls).toEqual([[true], [false]]);
});

test("shows a new `isSelected`", async () => {
  const children = <SwitchButton>Newsletter</SwitchButton>;
  const screen = await render(
    <SwitchField isSelected={false}>{children}</SwitchField>,
  );

  await screen.rerender(<SwitchField isSelected>{children}</SwitchField>);

  await expect.element(screen.getByRole("switch")).toBeChecked();
});

test.each([{ isDisabled: true }, { isReadOnly: true }])(
  "can't be turned on with %o",
  async (props) => {
    const onChange = vi.fn();
    const screen = await render(
      <SwitchField {...props} onChange={onChange}>
        <SwitchButton>Newsletter</SwitchButton>
      </SwitchField>,
    );

    await screen.getByText("Newsletter").click({ force: true });

    await expect.element(screen.getByRole("switch")).not.toBeChecked();
    expect(onChange).not.toHaveBeenCalled();
  },
);

test("is described by its description, which isn't part of its name", async () => {
  const screen = await render(
    <SwitchField>
      <SwitchButton>Newsletter</SwitchButton>
      <Description>Once a month</Description>
    </SwitchField>,
  );

  const control = screen.getByRole("switch", { name: "Newsletter" });

  await expect.element(control).toHaveAccessibleDescription("Once a month");
});

test("shows its error until it is turned on", async () => {
  const onSubmit = vi.fn((event: React.SubmitEvent) => {
    event.preventDefault();
  });
  const screen = await render(
    <form onSubmit={onSubmit}>
      <SwitchField isRequired>
        <SwitchButton>Accept the terms</SwitchButton>
        <FieldError>Accept the terms to continue</FieldError>
      </SwitchField>
      <Button type="submit">Submit</Button>
    </form>,
  );
  const error = screen.getByText("Accept the terms to continue");
  const control = screen.getByRole("switch");
  await expect.element(error).not.toBeInTheDocument();

  await screen.getByRole("button", { name: "Submit" }).click();
  await expect.element(error).toBeVisible();
  await expect
    .element(control)
    .toHaveAccessibleDescription("Accept the terms to continue");
  expect(onSubmit).not.toHaveBeenCalled();

  await screen.getByText("Accept the terms").click();
  await expect.element(error).not.toBeInTheDocument();

  await screen.getByRole("button", { name: "Submit" }).click();
  expect(onSubmit).toHaveBeenCalledOnce();
});

test("adds its `value` to its form only when on, and goes back to `defaultSelected` on reset", async () => {
  const screen = await render(
    <form aria-label="Emails">
      <SwitchField defaultSelected name="emails" value="newsletter">
        <SwitchButton>Newsletter</SwitchButton>
      </SwitchField>
      <Button type="reset">Reset</Button>
    </form>,
  );
  const form = screen.getByRole("form");
  await expect.element(form).toHaveFormValues({ emails: true });
  const readEmails = () =>
    new FormData(form.element() as HTMLFormElement).getAll("emails");
  expect(readEmails()).toEqual(["newsletter"]);

  await screen.getByText("Newsletter").click();
  await expect.poll(readEmails).toEqual([]);

  await screen.getByRole("button", { name: "Reset" }).click();
  await expect.poll(readEmails).toEqual(["newsletter"]);
});

test("gives its render props to `className` and `children`", async () => {
  const screen = await render(
    <SwitchField
      className={({ isSelected }) => (isSelected ? "on" : "off")}
      data-testid="field"
    >
      <SwitchButton className={({ isSelected }) => (isSelected ? "on" : "off")}>
        {({ isSelected }) => (isSelected ? "Subscribed" : "Subscribe")}
      </SwitchButton>
    </SwitchField>,
  );

  await screen.getByText("Subscribe").click();

  await expect.element(screen.getByText("Subscribed")).toHaveClass("on");
  await expect.element(screen.getByTestId("field")).toHaveClass("on");
});

test("allows overriding each part's styles with `className`", async () => {
  const parts = (className: Record<string, string> = {}) => (
    <SwitchField className={className.field} data-testid="field">
      <SwitchButton className={className.button}>Newsletter</SwitchButton>
    </SwitchField>
  );
  const screen = await render(parts());
  const field = screen.getByTestId("field");
  const button = screen.getByText("Newsletter");
  await expect.element(field).toHaveClass("flex-col");
  await expect.element(button).toHaveClass("gap-3");

  await screen.rerender(parts({ button: "gap-1", field: "flex-row" }));

  await expect.element(field).toHaveClass("flex-row");
  await expect.element(field).not.toHaveClass("flex-col");
  await expect.element(button).toHaveClass("gap-1");
  await expect.element(button).not.toHaveClass("gap-3");
});

test("gives refs to each of its parts", async () => {
  const field = createRef<HTMLDivElement>();
  const button = createRef<HTMLLabelElement>();
  const input = createRef<HTMLInputElement>();

  const screen = await render(
    <SwitchField data-testid="field" inputRef={input} ref={field}>
      <SwitchButton ref={button}>Newsletter</SwitchButton>
    </SwitchField>,
  );

  expect(field.current).toBe(screen.getByTestId("field").element());
  expect(button.current).toBe(screen.getByText("Newsletter").element());
  expect(input.current).toBe(screen.getByRole("switch").element());
});

test("focuses its control when its label is clicked", async () => {
  const screen = await render(
    <SwitchField>
      <SwitchButton>Name</SwitchButton>
    </SwitchField>,
  );

  await screen.getByText("Name").click();

  await expect
    .element(screen.getByRole("switch", { name: "Name" }))
    .toHaveFocus();
});

describe.each([
  { Example: SwitchFieldWithReactHookForm, library: "React Hook Form" },
  { Example: SwitchFieldWithTanStackForm, library: "TanStack Form" },
  { Example: SwitchFieldWithConform, library: "Conform" },
  { Example: SwitchFieldWithFormisch, library: "Formisch" },
  { Example: SwitchFieldWithFormik, library: "Formik" },
])("with $library", ({ Example }) => {
  test("marks it required, and shows no error before it's submitted", async () => {
    const screen = await render(<Example />);
    const control = screen.getByRole("switch", {
      name: "Automatic updates",
    });

    await screen.getByText("Automatic updates", { exact: true }).click();
    await screen.getByText("Automatic updates", { exact: true }).click();
    await userEvent.tab();

    await expect
      .element(screen.getByText("Your team requires automatic updates"))
      .not.toBeInTheDocument();
    await expect.element(control).toBeRequired();
    await expect.element(control).not.toBeInvalid();
  });

  test("shows its error, focuses it and doesn't submit when a submit fails", async () => {
    const onSubmit = vi.fn();
    const screen = await render(<Example onSubmit={onSubmit} />);
    const control = screen.getByRole("switch", {
      name: "Automatic updates",
    });

    await screen.getByRole("button", { name: "Save" }).click();

    await expect
      .element(screen.getByText("Your team requires automatic updates"))
      .toBeVisible();
    await expect
      .element(control)
      .toHaveAccessibleDescription("Your team requires automatic updates");
    await expect.element(control).toBeInvalid();
    await expect.element(control).toHaveFocus();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  test("focuses it again when another submit fails", async () => {
    const screen = await render(<Example />);
    const control = screen.getByRole("switch", {
      name: "Automatic updates",
    });
    await screen.getByRole("button", { name: "Save" }).click();
    await expect.element(control).toHaveFocus();

    await screen.getByRole("button", { name: "Save" }).click();

    await expect.element(control).toHaveFocus();
  });

  test("clears its error as soon as it's fixed, and shows it again once it's broken", async () => {
    const screen = await render(<Example />);
    const control = screen.getByRole("switch", {
      name: "Automatic updates",
    });
    await screen.getByRole("button", { name: "Save" }).click();
    await expect
      .element(screen.getByText("Your team requires automatic updates"))
      .toBeVisible();

    await screen.getByText("Automatic updates", { exact: true }).click();

    await expect
      .element(screen.getByText("Your team requires automatic updates"))
      .not.toBeInTheDocument();
    await expect.element(control).not.toBeInvalid();

    await screen.getByText("Automatic updates", { exact: true }).click();

    await expect
      .element(screen.getByText("Your team requires automatic updates"))
      .toBeVisible();
  });

  test("submits its value", async () => {
    const onSubmit = vi.fn();
    const screen = await render(<Example onSubmit={onSubmit} />);

    await screen.getByText("Automatic updates", { exact: true }).click();
    await screen.getByRole("button", { name: "Save" }).click();

    await expect
      .poll(() => onSubmit)
      .toHaveBeenCalledExactlyOnceWith({ automaticUpdates: true });
    await expect
      .element(screen.getByText("Your team requires automatic updates"))
      .not.toBeInTheDocument();
  });

  test("submits its value once it's fixed after a failed submit", async () => {
    const onSubmit = vi.fn();
    const screen = await render(<Example onSubmit={onSubmit} />);
    await screen.getByRole("button", { name: "Save" }).click();
    await expect
      .element(screen.getByText("Your team requires automatic updates"))
      .toBeVisible();

    await screen.getByText("Automatic updates", { exact: true }).click();
    await screen.getByRole("button", { name: "Save" }).click();

    await expect
      .poll(() => onSubmit)
      .toHaveBeenCalledExactlyOnceWith({ automaticUpdates: true });
  });
});
