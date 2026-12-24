import { test } from "vitest";
import { userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import ComboBoxDefault from "./examples/default";

test.each(COLOR_SCHEMES)(
  "focus ring around the field, in %s",
  async (scheme) => {
    const card = await renderCard(<ComboBoxDefault />, scheme);
    await userEvent.tab();
    await card.toMatchScreenshot(`combo-box/default/focus-field-${scheme}`);
  },
);

test.each(COLOR_SCHEMES)(
  "keyboard focus on an option, in %s",
  async (scheme) => {
    const card = await renderCard(<ComboBoxDefault />, scheme);
    await userEvent.tab();
    await userEvent.keyboard("{ArrowDown}{ArrowDown}");
    await card.toMatchScreenshot(`combo-box/default/focus-option-${scheme}`);
  },
);
