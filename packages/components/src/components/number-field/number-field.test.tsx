import { createRef } from "react";
import { describe, expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import type { NumberFieldProps } from "./number-field";

import { Description } from "../description/description";
import { FieldError } from "../field-error/field-error";
import { FieldGroup } from "../field-group/field-group";
import { Input } from "../input/input";
import { Label } from "../label/label";
import NumberFieldWithConform from "./examples/with-conform";
import NumberFieldWithFormik from "./examples/with-formik";
import NumberFieldWithFormisch from "./examples/with-formisch";
import NumberFieldWithReactHookForm from "./examples/with-react-hook-form";
import NumberFieldWithTanStackForm from "./examples/with-tanstack-form";
import {
  NumberField,
  NumberFieldDecrementButton,
  NumberFieldIncrementButton,
} from "./number-field";

const field = (props?: Partial<NumberFieldProps>) => (
  <NumberField {...props}>
    <Label>Copies</Label>
    <FieldGroup>
      <Input />
      <NumberFieldDecrementButton />
      <NumberFieldIncrementButton />
    </FieldGroup>
  </NumberField>
);

test("has an input of its own when it has no children", async () => {
  const screen = await render(
    <NumberField aria-label="Copies" defaultValue={3} />,
  );

  await expect
    .element(screen.getByRole("textbox", { name: "Copies" }))
    .toHaveValue("3");
});

test("reports the number typed when a user leaves it", async () => {
  const onChange = vi.fn();
  const screen = await render(field({ onChange }));

  await screen.getByRole("textbox").fill("1200");
  await userEvent.tab();

  await expect.element(screen.getByRole("textbox")).toHaveValue("1,200");
  expect(onChange).toHaveBeenCalledExactlyOnceWith(1200);
});

test("steps its value with its buttons and the arrow keys", async () => {
  const screen = await render(field({ defaultValue: 10, step: 5 }));
  const input = screen.getByRole("textbox");

  await screen.getByRole("button", { name: "Increase Copies" }).click();
  await expect.element(input).toHaveValue("15");

  await screen.getByRole("button", { name: "Decrease Copies" }).click();
  await expect.element(input).toHaveValue("10");

  await input.click();
  await userEvent.keyboard("{ArrowUp}");
  await expect.element(input).toHaveValue("15");
});

test("can't be stepped past its `minValue` or `maxValue`", async () => {
  const screen = await render(
    field({ defaultValue: 1, maxValue: 2, minValue: 1 }),
  );
  const decrease = screen.getByRole("button", { name: "Decrease Copies" });
  const increase = screen.getByRole("button", { name: "Increase Copies" });
  await expect.element(decrease).toBeDisabled();

  await increase.click();

  await expect.element(increase).toBeDisabled();
  await expect.element(decrease).toBeEnabled();
});

test("shows its value in its `formatOptions`", async () => {
  const screen = await render(
    field({ defaultValue: 0.4, formatOptions: { style: "percent" } }),
  );

  await expect.element(screen.getByRole("textbox")).toHaveValue("40%");
});

test("shows a new `value`", async () => {
  const screen = await render(field({ value: 3 }));

  await screen.rerender(field({ value: 4 }));

  await expect.element(screen.getByRole("textbox")).toHaveValue("4");
});

test.each([{ isDisabled: true }, { isReadOnly: true }])(
  "can't be typed in or stepped with %o",
  async (props) => {
    const screen = await render(field({ ...props, defaultValue: 3 }));

    await userEvent.tab();
    await userEvent.keyboard("1");

    await expect.element(screen.getByRole("textbox")).toHaveValue("3");
    await expect
      .element(screen.getByRole("button", { name: "Increase Copies" }))
      .toBeDisabled();
  },
);

test("is described by its description and its error", async () => {
  const screen = await render(
    <NumberField isInvalid>
      <Label>Copies</Label>
      <Input />
      <Description>Up to 10</Description>
      <FieldError>Enter a number</FieldError>
    </NumberField>,
  );
  const input = screen.getByRole("textbox", { name: "Copies" });

  await expect.element(input).toBeInvalid();
  await expect
    .element(input)
    .toHaveAccessibleDescription("Up to 10 Enter a number");
});

test("gives each part's render props to `className` and `children`", async () => {
  const className = ({ isDisabled }: { isDisabled: boolean }) =>
    isDisabled ? "on" : "off";
  const screen = await render(
    <NumberField
      aria-label="Copies"
      className={className}
      data-testid="field"
      isDisabled
    >
      {({ isDisabled }) => (
        <>
          <NumberFieldDecrementButton className={className} />
          <NumberFieldIncrementButton className={className} />
          {isDisabled ? "Disabled" : "Enabled"}
        </>
      )}
    </NumberField>,
  );

  await expect
    .element(screen.getByTestId("field"))
    .toHaveTextContent("Disabled");
  await expect.element(screen.getByTestId("field")).toHaveClass("on");
  await expect
    .element(screen.getByRole("button", { name: "Decrease Copies" }))
    .toHaveClass("on");
  await expect
    .element(screen.getByRole("button", { name: "Increase Copies" }))
    .toHaveClass("on");
});

test("allows overriding each part's styles with `className`", async () => {
  const parts = (className: Record<string, string> = {}) => (
    <NumberField
      aria-label="Copies"
      className={className.field}
      data-testid="field"
    >
      <NumberFieldDecrementButton className={className.button} />
      <NumberFieldIncrementButton className={className.button} />
    </NumberField>
  );
  const screen = await render(parts());
  const field = screen.getByTestId("field");
  const decrement = screen.getByRole("button", { name: "Decrease Copies" });
  const increment = screen.getByRole("button", { name: "Increase Copies" });
  await expect.element(field).toHaveClass("w-full");
  await expect.element(decrement).toHaveClass("px-1");
  await expect.element(increment).toHaveClass("px-1");

  await screen.rerender(parts({ button: "px-3", field: "w-64" }));

  await expect.element(field).toHaveClass("w-64");
  await expect.element(field).not.toHaveClass("w-full");
  await expect.element(decrement).toHaveClass("px-3");
  await expect.element(decrement).not.toHaveClass("px-1");
  await expect.element(increment).toHaveClass("px-3");
  await expect.element(increment).not.toHaveClass("px-1");
});

test("gives refs to each of its parts", async () => {
  const field = createRef<HTMLDivElement>();
  const decrement = createRef<HTMLButtonElement>();
  const increment = createRef<HTMLButtonElement>();

  const screen = await render(
    <NumberField aria-label="Copies" data-testid="field" ref={field}>
      <NumberFieldDecrementButton ref={decrement} />
      <NumberFieldIncrementButton ref={increment} />
    </NumberField>,
  );

  expect(field.current).toBe(screen.getByTestId("field").element());
  expect(decrement.current).toBe(
    screen.getByRole("button", { name: "Decrease Copies" }).element(),
  );
  expect(increment.current).toBe(
    screen.getByRole("button", { name: "Increase Copies" }).element(),
  );
});

test("focuses its control when its label is clicked", async () => {
  const screen = await render(field());

  await screen.getByText("Copies").click();

  await expect
    .element(screen.getByRole("textbox", { name: "Copies" }))
    .toHaveFocus();
});

describe.each([
  { Example: NumberFieldWithReactHookForm, library: "React Hook Form" },
  { Example: NumberFieldWithTanStackForm, library: "TanStack Form" },
  { Example: NumberFieldWithConform, library: "Conform" },
  { Example: NumberFieldWithFormisch, library: "Formisch" },
  { Example: NumberFieldWithFormik, library: "Formik" },
])("with $library", ({ Example }) => {
  test("marks it required, and shows no error before it's submitted", async () => {
    const screen = await render(<Example />);
    const control = screen.getByRole("textbox", { name: "Copies" });

    await control.fill("3");
    await userEvent.tab();
    await control.fill("");
    await userEvent.tab();

    await expect
      .element(screen.getByText("Enter how many copies"))
      .not.toBeInTheDocument();
    await expect.element(control).toBeRequired();
    await expect.element(control).not.toBeInvalid();
  });

  test("shows its error, focuses it and doesn't submit when a submit fails", async () => {
    const onSubmit = vi.fn();
    const screen = await render(<Example onSubmit={onSubmit} />);
    const control = screen.getByRole("textbox", { name: "Copies" });

    await screen.getByRole("button", { name: "Print" }).click();

    await expect
      .element(screen.getByText("Enter how many copies"))
      .toBeVisible();
    await expect
      .element(control)
      .toHaveAccessibleDescription("Enter how many copies");
    await expect.element(control).toBeInvalid();
    await expect.element(control).toHaveFocus();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  test("focuses it again when another submit fails", async () => {
    const screen = await render(<Example />);
    const control = screen.getByRole("textbox", { name: "Copies" });
    await screen.getByRole("button", { name: "Print" }).click();
    await expect.element(control).toHaveFocus();

    await screen.getByRole("button", { name: "Print" }).click();

    await expect.element(control).toHaveFocus();
  });

  test("clears its error once a user leaves it fixed, and shows it again once it's broken", async () => {
    const screen = await render(<Example />);
    const control = screen.getByRole("textbox", { name: "Copies" });
    await screen.getByRole("button", { name: "Print" }).click();
    await expect
      .element(screen.getByText("Enter how many copies"))
      .toBeVisible();

    await control.fill("3");
    await userEvent.tab();

    await expect
      .element(screen.getByText("Enter how many copies"))
      .not.toBeInTheDocument();
    await expect.element(control).not.toBeInvalid();

    await control.fill("");
    await userEvent.tab();

    await expect
      .element(screen.getByText("Enter how many copies"))
      .toBeVisible();
  });

  test("submits its value", async () => {
    const onSubmit = vi.fn();
    const screen = await render(<Example onSubmit={onSubmit} />);
    const control = screen.getByRole("textbox", { name: "Copies" });

    await control.fill("3");
    await screen.getByRole("button", { name: "Print" }).click();

    await expect
      .poll(() => onSubmit)
      .toHaveBeenCalledExactlyOnceWith({ copies: 3 });
    await expect
      .element(screen.getByText("Enter how many copies"))
      .not.toBeInTheDocument();
  });

  test("submits its value once it's fixed after a failed submit", async () => {
    const onSubmit = vi.fn();
    const screen = await render(<Example onSubmit={onSubmit} />);
    const control = screen.getByRole("textbox", { name: "Copies" });
    await screen.getByRole("button", { name: "Print" }).click();
    await expect
      .element(screen.getByText("Enter how many copies"))
      .toBeVisible();

    await control.fill("3");
    // Leaving the field removes its error, which moves the button.
    await userEvent.tab();
    await screen.getByRole("button", { name: "Print" }).click();

    await expect
      .poll(() => onSubmit)
      .toHaveBeenCalledExactlyOnceWith({ copies: 3 });
  });

  test("submits with Enter, as its button does", async () => {
    const onSubmit = vi.fn();
    const screen = await render(<Example onSubmit={onSubmit} />);
    const control = screen.getByRole("textbox", { name: "Copies" });

    await control.click();
    await userEvent.keyboard("{Enter}");
    await expect
      .element(screen.getByText("Enter how many copies"))
      .toBeVisible();
    await expect.element(control).toHaveFocus();

    await control.fill("3");
    await userEvent.keyboard("{Enter}");

    await expect
      .poll(() => onSubmit)
      .toHaveBeenCalledExactlyOnceWith({ copies: 3 });
  });
});
