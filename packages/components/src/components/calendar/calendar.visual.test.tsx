import { test } from "vitest";
import { userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import CalendarDefault from "./examples/default";

test.each(COLOR_SCHEMES)("focus ring on a day, in %s", async (scheme) => {
  const card = await renderCard(<CalendarDefault />, scheme);
  await userEvent.tab();
  await userEvent.tab();
  await userEvent.tab();
  await userEvent.keyboard("{ArrowDown}");
  await card.toMatchScreenshot(`calendar/default/focus-day-${scheme}`);
});
