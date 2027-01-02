import { expect, test } from "vitest";

import { mergeClassName } from "./merge-class-name";

const state = { defaultClassName: undefined, isOpen: true };

test("returns the component's classes when it has no `className`", () => {
  expect(mergeClassName("flex p-4", undefined)(state)).toBe("flex p-4");
});

test("adds a `className`, which wins where they conflict", () => {
  const className = "p-2 underline";

  expect(mergeClassName("flex p-4", className)(state)).toBe(
    "flex p-2 underline",
  );
});

test("calls a function with the component's state", () => {
  const className = ({ isOpen }: typeof state) => (isOpen ? "p-2" : "p-8");

  expect(mergeClassName("flex p-4", className)(state)).toBe("flex p-2");
});
