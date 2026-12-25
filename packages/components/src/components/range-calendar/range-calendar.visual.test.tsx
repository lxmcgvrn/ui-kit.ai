import { test } from "vitest";
import { userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import RangeCalendarDefault from "./examples/default";

test.each(COLOR_SCHEMES)("focus ring on a day, in %s", async (scheme) => {
  const card = await renderCard(<RangeCalendarDefault />, scheme);
  await userEvent.tab();
  await userEvent.tab();
  await userEvent.tab();
  await userEvent.keyboard("{ArrowDown}{ArrowDown}");
  await card.toMatchScreenshot(`range-calendar/default/focus-day-${scheme}`);
});
