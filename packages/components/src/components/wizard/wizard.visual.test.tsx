import { test } from "vitest";
import { userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import WizardDefault from "./examples/default";

test.each(COLOR_SCHEMES)("focus ring around a step, in %s", async (scheme) => {
  const card = await renderCard(<WizardDefault />, scheme);
  await userEvent.tab();
  await card.toMatchScreenshot(`wizard/default/focus-step-${scheme}`);
});
