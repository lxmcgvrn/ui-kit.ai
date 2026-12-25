import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import { Button } from "../button/button";
import { Description } from "../description/description";
import { FieldError } from "../field-error/field-error";
import { Label } from "../label/label";
import { RadioButton, RadioField, RadioGroup } from "./radio-group";

const children = (
  <>
    <Label>Theme</Label>
    <RadioField value="light">
      <RadioButton>Light</RadioButton>
      <Description>Dark on white</Description>
    </RadioField>
    <RadioField value="dark">
      <RadioButton>Dark</RadioButton>
    </RadioField>
  </>
);

test("is named by its label, and reports the option a user picks", async () => {
  const onChange = vi.fn();
  const screen = await render(
    <RadioGroup defaultValue="light" onChange={onChange}>
      {children}
    </RadioGroup>,
  );
  const group = screen.getByRole("radiogroup", { name: "Theme" });
  const light = group.getByRole("radio", { name: "Light" });
  const dark = group.getByRole("radio", { name: "Dark" });
  await expect.element(light).toBeChecked();

  await screen.getByText("Dark", { exact: true }).click();

  await expect.element(dark).toBeChecked();
  await expect.element(light).not.toBeChecked();
  expect(onChange).toHaveBeenCalledExactlyOnceWith("dark");
});

test("moves its selection with the arrow keys", async () => {
  const screen = await render(
    <RadioGroup defaultValue="light">{children}</RadioGroup>,
  );

  await userEvent.tab();
  await userEvent.keyboard("{ArrowDown}");

  const dark = screen.getByRole("radio", { name: "Dark" });
  await expect.element(dark).toBeChecked();
  await expect.element(dark).toHaveFocus();
});

test("shows a new `value`", async () => {
  const screen = await render(
    <RadioGroup value="light">{children}</RadioGroup>,
  );

  await screen.rerender(<RadioGroup value="dark">{children}</RadioGroup>);

  await expect
    .element(screen.getByRole("radio", { name: "Dark" }))
    .toBeChecked();
});

test.each([{ isDisabled: true }, { isReadOnly: true }])(
  "can't be changed with %o",
  async (props) => {
    const onChange = vi.fn();
    const screen = await render(
      <RadioGroup {...props} defaultValue="light" onChange={onChange}>
        {children}
      </RadioGroup>,
    );

    await screen.getByText("Dark", { exact: true }).click({ force: true });

    await expect
      .element(screen.getByRole("radio", { name: "Light" }))
      .toBeChecked();
    expect(onChange).not.toHaveBeenCalled();
  },
);

test("is described by its description and its error, and each option by its own", async () => {
  const screen = await render(
    <RadioGroup isInvalid>
      {children}
      <Description>For the whole app</Description>
      <FieldError>Pick a theme</FieldError>
    </RadioGroup>,
  );

  await expect
    .element(screen.getByRole("radiogroup"))
    .toHaveAccessibleDescription("For the whole app Pick a theme");
  await expect
    .element(screen.getByRole("radio", { name: "Light" }))
    .toHaveAccessibleDescription(/^Dark on white/);
});

test("shows its error until an option is picked", async () => {
  const onSubmit = vi.fn((event: React.SubmitEvent) => {
    event.preventDefault();
  });
  const screen = await render(
    <form onSubmit={onSubmit}>
      <RadioGroup isRequired name="theme">
        {children}
        <FieldError>Pick a theme</FieldError>
      </RadioGroup>
      <Button type="submit">Save</Button>
    </form>,
  );
  const error = screen.getByText("Pick a theme");
  const save = screen.getByRole("button", { name: "Save" });

  await save.click();
  await expect.element(error).toBeVisible();
  expect(onSubmit).not.toHaveBeenCalled();

  await screen.getByText("Light").click();
  await expect.element(error).not.toBeInTheDocument();

  await save.click();
  expect(onSubmit).toHaveBeenCalledOnce();
});

test("gives its render props to `className` and `children`", async () => {
  const screen = await render(
    <RadioGroup
      aria-label="Theme"
      className={({ isInvalid }) => (isInvalid ? "on" : "off")}
      defaultValue="light"
      isInvalid
    >
      {({ isInvalid }) => (
        <RadioField
          className={({ isSelected }) => (isSelected ? "on" : "off")}
          data-testid="field"
          value="light"
        >
          <RadioButton
            className={({ isSelected }) => (isSelected ? "on" : "off")}
          >
            {({ isSelected }) =>
              isSelected && isInvalid ? "Picked" : "Not picked"
            }
          </RadioButton>
        </RadioField>
      )}
    </RadioGroup>,
  );

  await expect.element(screen.getByRole("radiogroup")).toHaveClass("on");
  await expect.element(screen.getByTestId("field")).toHaveClass("on");
  await expect.element(screen.getByText("Picked")).toHaveClass("on");
});

test("allows overriding each part's styles with `className`", async () => {
  const parts = (className: Record<string, string> = {}) => (
    <RadioGroup aria-label="Theme" className={className.group}>
      <RadioField className={className.field} data-testid="field" value="light">
        <RadioButton className={className.button}>Light</RadioButton>
      </RadioField>
    </RadioGroup>
  );
  const screen = await render(parts());
  const field = screen.getByTestId("field");
  const button = screen.getByText("Light");
  await expect.element(field).toHaveClass("flex-col");
  await expect.element(button).toHaveClass("gap-3");

  await screen.rerender(
    parts({ button: "gap-1", field: "flex-row", group: "w-64" }),
  );

  await expect.element(screen.getByRole("radiogroup")).toHaveClass("w-64");
  await expect.element(field).toHaveClass("flex-row");
  await expect.element(field).not.toHaveClass("flex-col");
  await expect.element(button).toHaveClass("gap-1");
  await expect.element(button).not.toHaveClass("gap-3");
});

test("gives refs to each of its parts", async () => {
  const refs = {
    button: createRef<HTMLLabelElement>(),
    field: createRef<HTMLDivElement>(),
    group: createRef<HTMLDivElement>(),
    input: createRef<HTMLInputElement>(),
  };

  const screen = await render(
    <RadioGroup aria-label="Theme" ref={refs.group}>
      <RadioField
        data-testid="field"
        inputRef={refs.input}
        ref={refs.field}
        value="light"
      >
        <RadioButton ref={refs.button}>Light</RadioButton>
      </RadioField>
    </RadioGroup>,
  );

  expect(refs.group.current).toBe(screen.getByRole("radiogroup").element());
  expect(refs.field.current).toBe(screen.getByTestId("field").element());
  expect(refs.button.current).toBe(screen.getByText("Light").element());
  expect(refs.input.current).toBe(screen.getByRole("radio").element());
});
