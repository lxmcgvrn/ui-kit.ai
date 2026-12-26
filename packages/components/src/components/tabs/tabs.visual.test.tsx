import { onTestFinished, test } from "vitest";
import { userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import TabsDefault from "./examples/default";

test.each(COLOR_SCHEMES)("focus ring on a tab, in %s", async (scheme) => {
  const card = await renderCard(<TabsDefault />, scheme);
  await userEvent.tab();
  await card.toMatchScreenshot(`tabs/default/focus-tab-${scheme}`);
});

test.each(COLOR_SCHEMES)("focus ring on the panel, in %s", async (scheme) => {
  const card = await renderCard(<TabsDefault />, scheme);
  await userEvent.tab();
  await userEvent.tab();
  await card.toMatchScreenshot(`tabs/default/focus-panel-${scheme}`);
});

test.each(COLOR_SCHEMES)("pressed tab, in %s", async (scheme) => {
  const card = await renderCard(<TabsDefault />, scheme);
  await userEvent.tab();
  await userEvent.keyboard("[Space>]");
  onTestFinished(() => userEvent.keyboard("[/Space]"));
  await card.toMatchScreenshot(`tabs/default/pressed-tab-${scheme}`);
});
