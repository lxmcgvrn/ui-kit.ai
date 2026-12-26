import { test } from "vitest";
import { page } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import ToggleButtonDefault from "./examples/default";

test.each(COLOR_SCHEMES)(
  "a hovered button that is on, in %s",
  async (scheme) => {
    const card = await renderCard(<ToggleButtonDefault />, scheme);
    await page.getByRole("button").hover();
    await card.toMatchScreenshot(
      `toggle-button/default/hover-button-${scheme}`,
    );
  },
);
