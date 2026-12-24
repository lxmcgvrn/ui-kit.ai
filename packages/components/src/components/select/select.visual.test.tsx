import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import SelectDefault from "./examples/default";

test.each(COLOR_SCHEMES)("focus ring on its button, in %s", async (scheme) => {
  const card = await renderCard(<SelectDefault />, scheme);
  await userEvent.tab();
  await card.toMatchScreenshot(`select/default/focus-button-${scheme}`);
});

test.each(COLOR_SCHEMES)(
  "keyboard focus on its selected option, in %s",
  async (scheme) => {
    const card = await renderCard(<SelectDefault />, scheme);
    await userEvent.tab();
    await userEvent.keyboard("{Enter}{ArrowDown}{Enter}");
    // reopen it only once it has closed
    await expect.element(page.getByRole("listbox")).not.toBeInTheDocument();
    await userEvent.keyboard("{Enter}");
    await expect
      .element(page.getByRole("option", { name: "Banana" }))
      .toHaveFocus();
    await card.toMatchScreenshot(
      `select/default/focus-selected-option-${scheme}`,
    );
  },
);
