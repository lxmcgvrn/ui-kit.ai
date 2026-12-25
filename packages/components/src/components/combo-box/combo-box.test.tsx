import { createRef } from "react";
import { describe, expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import { Button } from "../button/button";
import { Description } from "../description/description";
import { FieldError } from "../field-error/field-error";
import { Label } from "../label/label";
import {
  ComboBox,
  ComboBoxButton,
  ComboBoxClearButton,
  ComboBoxFieldGroup,
  ComboBoxInput,
  ComboBoxValue,
} from "./combo-box";
import ComboBoxMultipleWithTags from "./examples/multiple-with-tags";
import ComboBoxWithConform from "./examples/with-conform";
import ComboBoxWithFormik from "./examples/with-formik";
import ComboBoxWithFormisch from "./examples/with-formisch";
import ComboBoxWithReactHookForm from "./examples/with-react-hook-form";
import ComboBoxWithTanStackForm from "./examples/with-tanstack-form";

const items = [
  { icon: <svg data-testid="apple-icon" />, id: "apple", textValue: "Apple" },
  { id: "pear", textValue: "Pear" },
];

const children = (
  <>
    <Label>Fruit</Label>
    <ComboBoxFieldGroup>
      <ComboBoxInput />
      <ComboBoxClearButton />
      <ComboBoxButton />
    </ComboBoxFieldGroup>
  </>
);

test("opens its list when its input is clicked", async () => {
  const screen = await render(<ComboBox items={items}>{children}</ComboBox>);

  await screen.getByRole("combobox").click();

  await expect
    .element(screen.getByRole("option", { name: "Pear" }))
    .toBeVisible();
});

test("lists the options that match what is typed, and selects one", async () => {
  const onChange = vi.fn();
  const screen = await render(
    <ComboBox items={items} onChange={onChange}>
      {children}
    </ComboBox>,
  );

  await screen.getByRole("combobox").fill("pe");
  await expect
    .element(screen.getByRole("option", { name: "Apple" }))
    .not.toBeInTheDocument();
  await screen.getByRole("option", { name: "Pear" }).click();

  await expect.element(screen.getByRole("combobox")).toHaveValue("Pear");
  expect(onChange).toHaveBeenCalledExactlyOnceWith("pear");
});

test("shows a new `value`", async () => {
  const screen = await render(
    <ComboBox items={items} value="apple">
      {children}
    </ComboBox>,
  );

  await screen.rerender(
    <ComboBox items={items} value="pear">
      {children}
    </ComboBox>,
  );

  await expect.element(screen.getByRole("combobox")).toHaveValue("Pear");
});

test("goes back to its `defaultValue` when its form is reset", async () => {
  const screen = await render(
    <form>
      <ComboBox defaultValue="apple" items={items}>
        {children}
      </ComboBox>
      <Button type="reset">Reset</Button>
    </form>,
  );

  await screen.getByRole("button", { name: "Clear" }).click();
  await expect.element(screen.getByRole("combobox")).toHaveValue("");
  await screen.getByRole("button", { name: "Reset" }).click();

  await expect.element(screen.getByRole("combobox")).toHaveValue("Apple");
});

test("shows the selected option's icon", async () => {
  const screen = await render(
    <ComboBox defaultValue="apple" items={items}>
      {children}
    </ComboBox>,
  );

  await expect.element(screen.getByTestId("apple-icon")).toBeInTheDocument();
});

test("clears its value", async () => {
  const onChange = vi.fn();
  const screen = await render(
    <ComboBox defaultValue="apple" items={items} onChange={onChange}>
      {children}
    </ComboBox>,
  );

  await screen.getByRole("button", { name: "Clear" }).click();

  await expect.element(screen.getByRole("combobox")).toHaveValue("");
  expect(onChange).toHaveBeenCalledExactlyOnceWith(null);
});

test("selects several options with `selectionMode`, and lists them", async () => {
  const onChange = vi.fn();
  const screen = await render(
    <ComboBox items={items} onChange={onChange} selectionMode="multiple">
      <Label>Fruit</Label>
      <ComboBoxFieldGroup>
        <ComboBoxInput />
        <ComboBoxClearButton />
      </ComboBoxFieldGroup>
      <ComboBoxValue data-testid="value" placeholder="None" />
    </ComboBox>,
  );
  const value = screen.getByTestId("value");
  await expect.element(value).toHaveTextContent("None");

  await screen.getByRole("combobox").click();
  await screen.getByRole("option", { name: "Apple" }).click();
  await screen.getByRole("option", { name: "Pear" }).click();

  expect(onChange).toHaveBeenLastCalledWith(["apple", "pear"]);
  await expect.element(value).toHaveTextContent("Apple and Pear");
});

test("clears only its text when several options can be selected", async () => {
  const screen = await render(
    <ComboBox
      aria-label="Fruit"
      defaultValue={["apple"]}
      items={items}
      selectionMode="multiple"
    >
      <ComboBoxFieldGroup>
        <ComboBoxInput />
        <ComboBoxClearButton data-testid="clear" />
      </ComboBoxFieldGroup>
      <ComboBoxValue data-testid="value" />
    </ComboBox>,
  );
  const input = screen.getByRole("combobox");
  await input.click();
  await userEvent.keyboard("Pe");
  await expect.element(input).toHaveValue("Pe");

  // A screen reader presses a button without moving focus to it, as this event does.
  screen
    .getByTestId("clear")
    .element()
    .dispatchEvent(new MouseEvent("click", { bubbles: true }));

  await expect.element(input).toHaveValue("");
  await expect.element(screen.getByTestId("value")).toHaveTextContent("Apple");
});

test("removes a selected option by its tag in the example with tags", async () => {
  const screen = await render(<ComboBoxMultipleWithTags />);
  const tags = screen.getByRole("grid", { name: "Selected labels" });

  await tags.getByRole("row", { name: "Bug" }).getByRole("button").click();

  await expect.element(tags.getByRole("row")).toHaveTextContent("Docs");
});

test.each([{ isDisabled: true }, { isReadOnly: true }])(
  "can't be opened, typed in or cleared with %o",
  async (props) => {
    const screen = await render(
      <ComboBox {...props} defaultValue="apple" items={items}>
        {children}
      </ComboBox>,
    );
    const input = screen.getByRole("combobox");

    await input.click({ force: true });
    await expect.element(screen.getByRole("listbox")).not.toBeInTheDocument();
    await userEvent.keyboard("s");

    await expect.element(input).toHaveValue("Apple");
    await expect
      .element(screen.getByRole("button", { name: "Clear" }))
      .toBeDisabled();
  },
);

test("shows its empty state when nothing matches", async () => {
  const screen = await render(
    <ComboBox
      allowsEmptyCollection
      items={items}
      renderEmptyState={() => "No fruit"}
    >
      {children}
    </ComboBox>,
  );

  await screen.getByRole("combobox").fill("zzz");

  await expect
    .element(screen.getByRole("listbox"))
    .toHaveTextContent("No fruit");
});

test("is described by its description and its error", async () => {
  const screen = await render(
    <ComboBox isInvalid items={items}>
      {children}
      <Description>In season</Description>
      <FieldError>Pick a fruit</FieldError>
    </ComboBox>,
  );

  await expect
    .element(screen.getByRole("combobox"))
    .toHaveAccessibleDescription("In season Pick a fruit");
});

test("gives each part's render props to `className` and `children`", async () => {
  const state = ({ isDisabled }: { isDisabled: boolean }) =>
    isDisabled ? "on" : "off";
  const screen = await render(
    <ComboBox
      className={state}
      data-testid="combo-box"
      defaultValue="apple"
      isDisabled
      items={items}
    >
      {({ isDisabled }) => (
        <>
          <Label>{isDisabled ? "Out of season" : "In season"}</Label>
          <ComboBoxFieldGroup className={state}>
            <ComboBoxInput className={state} />
            <ComboBoxClearButton className={state} />
            <ComboBoxButton aria-label="Open" className={state} />
          </ComboBoxFieldGroup>
          <ComboBoxValue
            className={({ isPlaceholder }) => (isPlaceholder ? "none" : "some")}
          >
            {({ selectedText }) => `Chose ${selectedText}`}
          </ComboBoxValue>
        </>
      )}
    </ComboBox>,
  );

  await expect.element(screen.getByTestId("combo-box")).toHaveClass("on");
  await expect.element(screen.getByRole("group")).toHaveClass("on");
  await expect
    .element(screen.getByRole("combobox", { name: "Out of season" }))
    .toHaveClass("on");
  await expect
    .element(screen.getByRole("button", { name: "Clear" }))
    .toHaveClass("on");
  await expect
    .element(screen.getByRole("button", { name: /Open/ }))
    .toHaveClass("on");
  await expect.element(screen.getByText("Chose Apple")).toHaveClass("some");
});

test("allows overriding each part's styles with `className`", async () => {
  const parts = (className: Record<string, string> = {}) => (
    <ComboBox
      aria-label="Fruit"
      className={className.comboBox}
      data-testid="combo-box"
      defaultValue="apple"
      items={items}
    >
      <ComboBoxFieldGroup className={className.group}>
        <ComboBoxInput className={className.input} />
        <ComboBoxClearButton className={className.clearButton} />
        <ComboBoxButton aria-label="Open" className={className.button} />
      </ComboBoxFieldGroup>
      <ComboBoxValue className={className.value} data-testid="value" />
    </ComboBox>
  );
  const screen = await render(parts());
  const comboBox = screen.getByTestId("combo-box");
  const group = screen.getByRole("group");
  const input = screen.getByRole("combobox");
  const clearButton = screen.getByRole("button", { name: "Clear" });
  const button = screen.getByRole("button", { name: "Open" });
  const value = screen.getByTestId("value");
  await expect.element(comboBox).toHaveClass("w-full");
  await expect.element(group).toHaveClass("items-center");
  await expect.element(input).toHaveClass("px-3");
  await expect.element(clearButton).toHaveClass("transition-opacity");
  await expect.element(button).toHaveClass("px-1");
  await expect.element(value).toHaveClass("mt-2");

  await screen.rerender(
    parts({
      button: "px-2",
      clearButton: "transition-none",
      comboBox: "w-64",
      group: "items-end",
      input: "px-2",
      value: "mt-4",
    }),
  );

  await expect.element(comboBox).toHaveClass("w-64");
  await expect.element(comboBox).not.toHaveClass("w-full");
  await expect.element(group).toHaveClass("items-end");
  await expect.element(group).not.toHaveClass("items-center");
  await expect.element(input).toHaveClass("px-2");
  await expect.element(input).not.toHaveClass("px-3");
  await expect.element(clearButton).toHaveClass("transition-none");
  await expect.element(clearButton).not.toHaveClass("transition-opacity");
  await expect.element(button).toHaveClass("px-2");
  await expect.element(button).not.toHaveClass("px-1");
  await expect.element(value).toHaveClass("mt-4");
  await expect.element(value).not.toHaveClass("mt-2");
});

test("gives refs to each of its parts", async () => {
  const comboBox = createRef<HTMLDivElement>();
  const group = createRef<HTMLDivElement>();
  const input = createRef<HTMLInputElement>();
  const clearButton = createRef<HTMLButtonElement>();
  const button = createRef<HTMLButtonElement>();
  const value = createRef<HTMLDivElement>();

  const screen = await render(
    <ComboBox
      aria-label="Fruit"
      data-testid="combo-box"
      defaultValue="apple"
      items={items}
      ref={comboBox}
    >
      <ComboBoxFieldGroup ref={group}>
        <ComboBoxInput ref={input} />
        <ComboBoxClearButton ref={clearButton} />
        <ComboBoxButton aria-label="Open" ref={button} />
      </ComboBoxFieldGroup>
      <ComboBoxValue data-testid="value" ref={value} />
    </ComboBox>,
  );

  expect(comboBox.current).toBe(screen.getByTestId("combo-box").element());
  expect(group.current).toBe(screen.getByRole("group").element());
  expect(input.current).toBe(screen.getByRole("combobox").element());
  expect(clearButton.current).toBe(
    screen.getByRole("button", { name: "Clear" }).element(),
  );
  expect(button.current).toBe(
    screen.getByRole("button", { name: "Open" }).element(),
  );
  expect(value.current).toBe(screen.getByTestId("value").element());
});

test("focuses its control when its label is clicked", async () => {
  const screen = await render(<ComboBox items={items}>{children}</ComboBox>);

  await screen.getByText("Fruit").click();

  await expect
    .element(screen.getByRole("combobox", { name: "Fruit" }))
    .toHaveFocus();
});

describe.each([
  { Example: ComboBoxWithReactHookForm, library: "React Hook Form" },
  { Example: ComboBoxWithTanStackForm, library: "TanStack Form" },
  { Example: ComboBoxWithConform, library: "Conform" },
  { Example: ComboBoxWithFormisch, library: "Formisch" },
  { Example: ComboBoxWithFormik, library: "Formik" },
])("with $library", ({ Example }) => {
  test("marks it required, and shows no error before it's submitted", async () => {
    const screen = await render(<Example />);
    const control = screen.getByRole("combobox", { name: "License" });

    await control.fill("MI");
    await screen.getByRole("option", { name: "MIT" }).click();
    await control.fill("");
    await userEvent.tab();

    await expect
      .element(screen.getByText("Choose a license"))
      .not.toBeInTheDocument();
    await expect.element(control).toBeRequired();
    await expect.element(control).not.toBeInvalid();
  });

  test("shows its error, focuses it and doesn't submit when a submit fails", async () => {
    const onSubmit = vi.fn();
    const screen = await render(<Example onSubmit={onSubmit} />);
    const control = screen.getByRole("combobox", { name: "License" });

    await screen.getByRole("button", { name: "Publish" }).click();

    await expect.element(screen.getByText("Choose a license")).toBeVisible();
    await expect
      .element(control)
      .toHaveAccessibleDescription("Choose a license");
    await expect.element(control).toBeInvalid();
    await expect.element(control).toHaveFocus();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  test("focuses it again when another submit fails", async () => {
    const screen = await render(<Example />);
    const control = screen.getByRole("combobox", { name: "License" });
    await screen.getByRole("button", { name: "Publish" }).click();
    await expect.element(control).toHaveFocus();

    await screen.getByRole("button", { name: "Publish" }).click();

    await expect.element(control).toHaveFocus();
  });

  test("clears its error as soon as it's fixed, and shows it again once it's broken", async () => {
    const screen = await render(<Example />);
    const control = screen.getByRole("combobox", { name: "License" });
    await screen.getByRole("button", { name: "Publish" }).click();
    await expect.element(screen.getByText("Choose a license")).toBeVisible();

    await control.fill("MI");
    await screen.getByRole("option", { name: "MIT" }).click();

    await expect
      .element(screen.getByText("Choose a license"))
      .not.toBeInTheDocument();
    await expect.element(control).not.toBeInvalid();

    await control.fill("");

    await expect.element(screen.getByText("Choose a license")).toBeVisible();
  });

  test("submits its value", async () => {
    const onSubmit = vi.fn();
    const screen = await render(<Example onSubmit={onSubmit} />);
    const control = screen.getByRole("combobox", { name: "License" });

    await control.fill("MI");
    await screen.getByRole("option", { name: "MIT" }).click();
    await screen.getByRole("button", { name: "Publish" }).click();

    await expect
      .poll(() => onSubmit)
      .toHaveBeenCalledExactlyOnceWith({ license: "mit" });
    await expect
      .element(screen.getByText("Choose a license"))
      .not.toBeInTheDocument();
  });

  test("submits its value once it's fixed after a failed submit", async () => {
    const onSubmit = vi.fn();
    const screen = await render(<Example onSubmit={onSubmit} />);
    const control = screen.getByRole("combobox", { name: "License" });
    await screen.getByRole("button", { name: "Publish" }).click();
    await expect.element(screen.getByText("Choose a license")).toBeVisible();

    await control.fill("MI");
    await screen.getByRole("option", { name: "MIT" }).click();
    await screen.getByRole("button", { name: "Publish" }).click();

    await expect
      .poll(() => onSubmit)
      .toHaveBeenCalledExactlyOnceWith({ license: "mit" });
  });
});
