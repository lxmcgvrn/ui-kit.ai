import { expect, test } from "vitest";

import { toPlainText, toRelativeLinks } from "./links";

test("makes links to the docs relative", () => {
  expect(
    toRelativeLinks("The [intent](https://ui-kit.ai/docs/theme#intent-api)."),
  ).toBe("The [intent](/docs/theme#intent-api).");
});

test("leaves other links and plain URLs alone", () => {
  const markdown =
    "See [MDN](https://developer.mozilla.org/) or https://ui-kit.ai/docs.";
  expect(toRelativeLinks(markdown)).toBe(markdown);
});

test("takes links and code spans out of plain text", () => {
  expect(toPlainText("Put it in a [`Card`](/docs/components/card).")).toBe(
    "Put it in a Card.",
  );
});
