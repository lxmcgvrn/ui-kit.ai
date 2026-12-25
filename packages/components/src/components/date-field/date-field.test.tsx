import { parseDate } from "@internationalized/date";
import { createRef } from "react";
import { describe, expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import { Button } from "../button/button";
import { DateInput } from "../date-input/date-input";
import { Description } from "../description/description";
import { FieldError } from "../field-error/field-error";
import { Form } from "../form/form";
import { Label } from "../label/label";
import { DateField } from "./date-field";
import DateFieldWithConform from "./examples/with-conform";
import DateFieldWithFormik from "./examples/with-formik";
import DateFieldWithFormisch from "./examples/with-formisch";
import DateFieldWithReactHookForm from "./examples/with-react-hook-form";
import DateFieldWithTanStackForm from "./examples/with-tanstack-form";

const june9 = parseDate("2026-06-09");

test("has an input of its own when it has no children", async () => {
  const screen = await render(
    <DateField aria-label="Release" defaultValue={june9} />,
  );

  await expect
    .element(screen.getByRole("group", { name: "Release" }))
    .toHaveTextContent("6/9/2026");
});

test("reports the date a user types", async () => {
  const onChange = vi.fn();
  await render(<DateField aria-label="Release" onChange={onChange} />);

  await userEvent.tab();
  await userEvent.keyboard("06092026");

  expect(onChange).toHaveBeenLastCalledWith(june9);
});

test("shows a new `value`", async () => {
  const screen = await render(<DateField aria-label="Release" value={june9} />);

  await screen.rerender(
    <DateField aria-label="Release" value={parseDate("2026-06-18")} />,
  );

  await expect
    .element(screen.getByRole("group", { name: "Release" }))
    .toHaveTextContent("6/18/2026");
});

test("goes back to its `defaultValue` when its form is reset", async () => {
  const screen = await render(
    <form>
      <DateField aria-label="Release" defaultValue={june9} />
      <Button type="reset">Reset</Button>
    </form>,
  );
  const input = screen.getByRole("group", { name: "Release" });
  await userEvent.tab();
  await userEvent.keyboard("07");
  await expect.element(input).toHaveTextContent("7/9/2026");

  await screen.getByRole("button", { name: "Reset" }).click();

  await expect.element(input).toHaveTextContent("6/9/2026");
});

test("focuses its first part when its form can't be submitted without it", async () => {
  const screen = await render(
    <Form>
      <DateField aria-label="Release" isRequired />
      <Button type="submit">Publish</Button>
    </Form>,
  );

  await screen.getByRole("button", { name: "Publish" }).click();

  await expect
    .element(screen.getByRole("spinbutton", { name: /month/ }))
    .toHaveFocus();
});

test.each([{ isDisabled: true }, { isReadOnly: true }])(
  "can't be changed with %o",
  async (props) => {
    const screen = await render(
      <DateField aria-label="Release" defaultValue={june9} {...props} />,
    );

    await userEvent.tab();
    await userEvent.keyboard("{ArrowUp}");

    await expect
      .element(screen.getByRole("group", { name: "Release" }))
      .toHaveTextContent("6/9/2026");
  },
);

test("is described by its description and its error", async () => {
  const screen = await render(
    <DateField isInvalid>
      <Label>Release</Label>
      <DateInput />
      <Description>In your time zone</Description>
      <FieldError>Enter a date</FieldError>
    </DateField>,
  );

  await expect
    .element(screen.getByRole("group", { name: "Release" }))
    .toHaveAccessibleDescription("In your time zone Enter a date");
});

test("gives its render props to `className` and `children`", async () => {
  const screen = await render(
    <DateField
      className={({ isDisabled }) => (isDisabled ? "on" : "off")}
      data-testid="field"
      isDisabled
    >
      {({ isDisabled }) => <Label>{isDisabled ? "Closed" : "Open"}</Label>}
    </DateField>,
  );

  await expect.element(screen.getByTestId("field")).toHaveClass("on");
  await expect.element(screen.getByText("Closed")).toBeVisible();
});

test("allows overriding its styles with `className`", async () => {
  const screen = await render(
    <DateField aria-label="Release" data-testid="field" />,
  );
  const field = screen.getByTestId("field");
  await expect.element(field).toHaveClass("w-full");

  await screen.rerender(
    <DateField aria-label="Release" className="w-64" data-testid="field" />,
  );

  await expect.element(field).toHaveClass("w-64");
  await expect.element(field).not.toHaveClass("w-full");
});

test("gives its ref to its root element", async () => {
  const ref = createRef<HTMLDivElement>();

  const screen = await render(
    <DateField aria-label="Release" data-testid="field" ref={ref} />,
  );

  expect(ref.current).toBe(screen.getByTestId("field").element());
});

test("focuses its first part when its label is clicked", async () => {
  const screen = await render(
    <DateField>
      <Label>Release</Label>
      <DateInput />
    </DateField>,
  );

  await screen.getByText("Release").click();

  await expect
    .element(screen.getByRole("spinbutton", { name: /month/ }))
    .toHaveFocus();
});

describe.each([
  { Example: DateFieldWithReactHookForm, library: "React Hook Form" },
  { Example: DateFieldWithTanStackForm, library: "TanStack Form" },
  { Example: DateFieldWithConform, library: "Conform" },
  { Example: DateFieldWithFormisch, library: "Formisch" },
  { Example: DateFieldWithFormik, library: "Formik" },
])("with $library", ({ Example }) => {
  test("marks it required, and shows no error before it's submitted", async () => {
    const screen = await render(<Example />);
    const month = screen.getByRole("spinbutton", { name: /month/ });

    await month.click();
    await userEvent.keyboard("06182026");
    await userEvent.keyboard("{Backspace>20/}");
    await userEvent.tab();

    await expect
      .element(screen.getByText("Enter a release date"))
      .not.toBeInTheDocument();
    await expect.element(month).toBeRequired();
    await expect.element(month).not.toBeInvalid();
  });

  test("shows its error, focuses it and doesn't submit when a submit fails", async () => {
    const onSubmit = vi.fn();
    const screen = await render(<Example onSubmit={onSubmit} />);
    const month = screen.getByRole("spinbutton", { name: /month/ });

    await screen.getByRole("button", { name: "Publish" }).click();

    await expect
      .element(screen.getByText("Enter a release date"))
      .toBeVisible();
    await expect
      .element(screen.getByRole("group", { name: "Release date" }))
      .toHaveAccessibleDescription("Enter a release date");
    await expect.element(month).toBeInvalid();
    await expect.element(month).toHaveFocus();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  test("focuses it again when another submit fails", async () => {
    const screen = await render(<Example />);
    const month = screen.getByRole("spinbutton", { name: /month/ });
    await screen.getByRole("button", { name: "Publish" }).click();
    await expect.element(month).toHaveFocus();

    await screen.getByRole("button", { name: "Publish" }).click();

    await expect.element(month).toHaveFocus();
  });

  test("clears its error as soon as it's fixed, and shows it again once it's broken", async () => {
    const screen = await render(<Example />);
    const month = screen.getByRole("spinbutton", { name: /month/ });
    await screen.getByRole("button", { name: "Publish" }).click();
    await expect
      .element(screen.getByText("Enter a release date"))
      .toBeVisible();

    await userEvent.keyboard("06182026");

    await expect
      .element(screen.getByText("Enter a release date"))
      .not.toBeInTheDocument();
    await expect.element(month).not.toBeInvalid();

    await userEvent.keyboard("{Backspace>20/}");

    await expect
      .element(screen.getByText("Enter a release date"))
      .toBeVisible();
  });

  test("submits its value", async () => {
    const onSubmit = vi.fn();
    const screen = await render(<Example onSubmit={onSubmit} />);

    await screen.getByRole("spinbutton", { name: /month/ }).click();
    await userEvent.keyboard("06182026");
    await screen.getByRole("button", { name: "Publish" }).click();

    await expect
      .poll(() => onSubmit)
      .toHaveBeenCalledExactlyOnceWith({ date: parseDate("2026-06-18") });
    await expect
      .element(screen.getByText("Enter a release date"))
      .not.toBeInTheDocument();
  });

  test("submits its value once it's fixed after a failed submit", async () => {
    const onSubmit = vi.fn();
    const screen = await render(<Example onSubmit={onSubmit} />);
    await screen.getByRole("button", { name: "Publish" }).click();
    await expect
      .element(screen.getByText("Enter a release date"))
      .toBeVisible();

    await userEvent.keyboard("06182026");
    await screen.getByRole("button", { name: "Publish" }).click();

    await expect
      .poll(() => onSubmit)
      .toHaveBeenCalledExactlyOnceWith({ date: parseDate("2026-06-18") });
  });
});
