import { test } from "vitest";
import { userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import DropZoneDefault from "./examples/default";

test.each(COLOR_SCHEMES)(
  "focus ring around the drop zone, in %s",
  async (scheme) => {
    const card = await renderCard(<DropZoneDefault />, scheme);
    await userEvent.tab();
    await card.toMatchScreenshot(`drop-zone/default/focus-zone-${scheme}`);
  },
);
