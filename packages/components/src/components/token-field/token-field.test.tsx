import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import type { TokenFieldProps } from "./token-field";

import { TokenFieldValue } from "../../lib/react-aria";
import { Description } from "../description/description";
import { Label } from "../label/label";
import TokenFieldMentions from "./examples/mentions";
import TokenFieldTags from "./examples/tags";
import { Token, TokenField, TokenInput } from "./token-field";

const thanks = new TokenFieldValue([
  { text: "Thanks ", type: "text" },
  { text: "@Maya", type: "token" },
]);

const tokenField = (props?: Partial<TokenFieldProps>) => (
  <TokenField defaultValue={thanks} {...props}>
    <Label>Comment</Label>
    <TokenInput>{(token) => <Token>{token.text}</Token>}</TokenInput>
    <Description>Everyone can read it.</Description>
  </TokenField>
);

test("is a text box named by its label, and described by its description", async () => {
  const screen = await render(tokenField());
  const input = screen.getByRole("textbox", { name: "Comment" });

  await expect.element(input).toMatchTextContent("@Maya");
  await expect
    .element(input)
    .toHaveAccessibleDescription("Everyone can read it.");
});

test("deletes a token as a whole", async () => {
  const onChange = vi.fn<(value: TokenFieldValue) => void>();
  const screen = await render(tokenField({ onChange }));

  await userEvent.tab();
  await userEvent.keyboard("{End}{Backspace}{Backspace}you");

  await expect.element(screen.getByText("@Maya")).not.toBeInTheDocument();
  expect(onChange.mock.lastCall?.[0].toString()).toBe("Thanksyou");
});

test("can't be changed when disabled or read-only", async () => {
  const onChange = vi.fn();
  const screen = await render(tokenField({ isReadOnly: true, onChange }));
  const input = screen.getByRole("textbox");
  await userEvent.tab();
  await expect.element(input).toHaveFocus();
  await userEvent.keyboard("{Backspace}");
  expect(onChange).not.toHaveBeenCalled();

  await screen.rerender(tokenField({ isDisabled: true, onChange }));
  await expect.element(input).toHaveAttribute("aria-disabled", "true");
});

test("turns each word into a token in the tags example", async () => {
  const screen = await render(<TokenFieldTags />);

  await userEvent.tab();
  await userEvent.keyboard("{End}help wanted,");

  await expect
    .element(screen.getByText("wanted", { exact: true }))
    .toBeVisible();
  await expect.element(screen.getByText("help", { exact: true })).toBeVisible();
});

test("suggests people after an @ in the mentions example", async () => {
  const screen = await render(<TokenFieldMentions />);
  await userEvent.tab();

  await userEvent.keyboard("{End}m");
  await expect
    .element(screen.getByRole("menuitem"))
    .toHaveAccessibleName("Maya");
  await userEvent.keyboard("{ArrowDown}{Enter}");

  await expect.element(screen.getByText("@Maya")).toBeVisible();
  await expect.element(screen.getByRole("menu")).not.toBeInTheDocument();
});

test("gives each part's render props to `className` and `children`", async () => {
  const screen = await render(
    <TokenField
      className={({ isReadOnly }) => (isReadOnly ? "read" : "write")}
      data-testid="field"
      defaultValue={thanks}
      isReadOnly
    >
      {({ isReadOnly }) => (
        <>
          <Label>{isReadOnly ? "Read" : "Write"}</Label>
          <TokenInput
            className={({ isReadOnly }) => (isReadOnly ? "read" : "write")}
          >
            {(token) => (
              <Token
                className={({ isSelected }) => (isSelected ? "on" : "off")}
              >
                {({ isSelected }) => (isSelected ? "Selected" : token.text)}
              </Token>
            )}
          </TokenInput>
        </>
      )}
    </TokenField>,
  );

  await expect.element(screen.getByTestId("field")).toHaveClass("read");
  await expect
    .element(screen.getByRole("textbox", { name: "Read" }))
    .toHaveClass("read");
  await expect.element(screen.getByText("@Maya")).toHaveClass("off");
});

test("allows overriding each part's styles with `className`", async () => {
  const parts = (className: Record<string, string> = {}) => (
    <TokenField
      aria-label="Comment"
      className={className.field}
      data-testid="field"
      defaultValue={thanks}
    >
      <TokenInput className={className.input}>
        {(token) => <Token className={className.token}>{token.text}</Token>}
      </TokenInput>
    </TokenField>
  );
  const screen = await render(parts());
  const field = screen.getByTestId("field");
  const input = screen.getByRole("textbox");
  const token = screen.getByText("@Maya");
  await expect.element(field).toHaveClass("w-full");
  await expect.element(input).toHaveClass("bg-base");
  await expect.element(token).toHaveClass("rounded-sm");

  await screen.rerender(
    parts({ field: "w-60", input: "bg-base-raised", token: "rounded-full" }),
  );

  await expect.element(field).toHaveClass("w-60");
  await expect.element(field).not.toHaveClass("w-full");
  await expect.element(input).toHaveClass("bg-base-raised");
  await expect.element(input).not.toHaveClass("bg-base");
  await expect.element(token).toHaveClass("rounded-full");
  await expect.element(token).not.toHaveClass("rounded-sm");
});

test("gives refs to each of its parts", async () => {
  const field = createRef<HTMLDivElement>();
  const input = createRef<HTMLDivElement>();
  const token = createRef<HTMLSpanElement>();

  const screen = await render(
    <TokenField
      aria-label="Comment"
      data-testid="field"
      defaultValue={thanks}
      ref={field}
    >
      <TokenInput ref={input}>
        {({ text }) => <Token ref={token}>{text}</Token>}
      </TokenInput>
    </TokenField>,
  );

  expect(field.current).toBe(screen.getByTestId("field").element());
  expect(input.current).toBe(screen.getByRole("textbox").element());
  expect(token.current).toBe(screen.getByText("@Maya").element());
});

test("focuses its control when its label is clicked", async () => {
  const screen = await render(tokenField());

  await screen.getByText("Comment").click();

  await expect.element(screen.getByRole("textbox")).toHaveFocus();
});
