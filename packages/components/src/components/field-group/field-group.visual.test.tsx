import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import FieldGroupComboBoxMenu from "./examples/combo-box-menu";
import FieldGroupDefault from "./examples/default";
import FieldGroupSelectSearchField from "./examples/select-search-field";
import FieldGroupSelectTextFieldButton from "./examples/select-text-field-button";

test.each(COLOR_SCHEMES)(
  "focus ring around the field it is in, in %s",
  async (scheme) => {
    const card = await renderCard(<FieldGroupDefault />, scheme);
    await userEvent.tab();
    await card.toMatchScreenshot(`field-group/default/focus-field-${scheme}`);
  },
);

test.each(COLOR_SCHEMES)(
  "focus ring on the first field it joins, in %s",
  async (scheme) => {
    const card = await renderCard(<FieldGroupSelectSearchField />, scheme);
    await userEvent.tab();
    await card.toMatchScreenshot(
      `field-group/select-search-field/focus-select-${scheme}`,
    );
  },
);

test.each(COLOR_SCHEMES)(
  "focus ring on the second field it joins, in %s",
  async (scheme) => {
    const card = await renderCard(<FieldGroupSelectSearchField />, scheme);
    await userEvent.tab();
    await userEvent.tab();
    await card.toMatchScreenshot(
      `field-group/select-search-field/focus-input-${scheme}`,
    );
  },
);

test.each(COLOR_SCHEMES)(
  "border while a select it joins is open, in %s",
  async (scheme) => {
    const card = await renderCard(<FieldGroupSelectSearchField />, scheme);
    const button = page.getByRole("button").first();
    await userEvent.click(button);
    await expect.element(page.getByRole("listbox")).toBeVisible();
    await userEvent.unhover(button);
    await card.toMatchScreenshot(
      `field-group/select-search-field/open-select-${scheme}`,
    );
  },
);

test.each(COLOR_SCHEMES)(
  "focus ring on a combo box beside a menu, in %s",
  async (scheme) => {
    const card = await renderCard(<FieldGroupComboBoxMenu />, scheme);
    await userEvent.tab();
    await card.toMatchScreenshot(
      `field-group/combo-box-menu/focus-input-${scheme}`,
    );
  },
);

test.each(COLOR_SCHEMES)(
  "focus ring on a menu beside a combo box, in %s",
  async (scheme) => {
    const card = await renderCard(<FieldGroupComboBoxMenu />, scheme);
    await userEvent.tab();
    await userEvent.tab();
    await card.toMatchScreenshot(
      `field-group/combo-box-menu/focus-button-${scheme}`,
    );
  },
);

test.each(COLOR_SCHEMES)(
  "focus ring on a select before a field and a button, in %s",
  async (scheme) => {
    const card = await renderCard(<FieldGroupSelectTextFieldButton />, scheme);
    await userEvent.tab();
    await card.toMatchScreenshot(
      `field-group/select-text-field-button/focus-select-${scheme}`,
    );
  },
);

test.each(COLOR_SCHEMES)(
  "focus ring on a field between a select and a button, in %s",
  async (scheme) => {
    const card = await renderCard(<FieldGroupSelectTextFieldButton />, scheme);
    await userEvent.tab();
    await userEvent.tab();
    await card.toMatchScreenshot(
      `field-group/select-text-field-button/focus-input-${scheme}`,
    );
  },
);

test.each(COLOR_SCHEMES)(
  "focus ring on a button after a select and a field, in %s",
  async (scheme) => {
    const card = await renderCard(<FieldGroupSelectTextFieldButton />, scheme);
    await userEvent.tab();
    await userEvent.tab();
    await userEvent.tab();
    await card.toMatchScreenshot(
      `field-group/select-text-field-button/focus-button-${scheme}`,
    );
  },
);
