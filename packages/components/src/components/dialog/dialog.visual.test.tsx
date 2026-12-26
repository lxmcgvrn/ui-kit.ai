import { test } from "vitest";
import { userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import DialogModalExample from "./examples/modal";

test.each(COLOR_SCHEMES)("the page behind a modal, in %s", async (scheme) => {
  const card = await renderCard(<DialogModalExample />, scheme);
  await userEvent.tab();
  await userEvent.keyboard("{Enter}");
  await card.toMatchScreenshot(`dialog/modal/open-modal-${scheme}`);
});
