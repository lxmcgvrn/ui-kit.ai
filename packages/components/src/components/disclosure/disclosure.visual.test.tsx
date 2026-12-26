import { test } from "vitest";
import { userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import DisclosureDefault from "./examples/default";

test.each(COLOR_SCHEMES)(
  "keyboard focus on its button, in %s",
  async (scheme) => {
    const card = await renderCard(<DisclosureDefault />, scheme);
    await userEvent.tab();
    await card.toMatchScreenshot(`disclosure/default/focus-button-${scheme}`);
  },
);
