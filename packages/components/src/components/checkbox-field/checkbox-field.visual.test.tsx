import { onTestFinished, test } from "vitest";
import { page, userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import CheckboxFieldDefault from "./examples/default";

test.each(COLOR_SCHEMES)(
  "focus ring on the checkbox, in %s",
  async (scheme) => {
    const card = await renderCard(<CheckboxFieldDefault />, scheme);
    await userEvent.tab();
    await card.toMatchScreenshot(
      `checkbox-field/default/focus-checkbox-${scheme}`,
    );
  },
);

test.each(COLOR_SCHEMES)("hovered checkbox, in %s", async (scheme) => {
  const card = await renderCard(<CheckboxFieldDefault />, scheme);
  await userEvent.hover(page.getByText("Show line numbers"));
  await card.toMatchScreenshot(
    `checkbox-field/default/hover-checkbox-${scheme}`,
  );
});

test.each(COLOR_SCHEMES)("pressed checkbox, in %s", async (scheme) => {
  const card = await renderCard(<CheckboxFieldDefault />, scheme);
  await userEvent.tab();
  await userEvent.keyboard("[Space>]");
  onTestFinished(() => userEvent.keyboard("[/Space]"));
  await card.toMatchScreenshot(
    `checkbox-field/default/pressed-checkbox-${scheme}`,
  );
});
