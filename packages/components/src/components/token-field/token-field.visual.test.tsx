import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import TokenFieldDefault from "./examples/default";
import TokenFieldMentions from "./examples/mentions";

test.each(COLOR_SCHEMES)("selected token, in %s", async (scheme) => {
  const card = await renderCard(<TokenFieldDefault />, scheme);
  await userEvent.tab();
  await userEvent.keyboard("{ControlOrMeta>}a{/ControlOrMeta}");
  await expect
    .element(page.getByText("@Maya"))
    .toHaveAttribute("data-selected");
  await card.toMatchScreenshot(`token-field/default/selected-token-${scheme}`);
});

test.each(COLOR_SCHEMES)("open menu of people, in %s", async (scheme) => {
  const card = await renderCard(<TokenFieldMentions />, scheme);
  await userEvent.tab();
  await userEvent.keyboard("{End}M");
  await expect
    .element(page.getByRole("menuitem", { name: "Maya" }))
    .toBeVisible();
  await card.toMatchScreenshot(`token-field/mentions/open-menu-${scheme}`);
});
