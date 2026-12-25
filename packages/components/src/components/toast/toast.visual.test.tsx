import { expect, onTestFinished, test } from "vitest";
import { page } from "vitest/browser";

import { COLOR_SCHEMES, renderCard } from "../../test/screenshot";
import ToastDefault from "./examples/default";
import ToastIntent from "./examples/intent";
import ToastWithAction from "./examples/with-action";

test.for(
  COLOR_SCHEMES.flatMap((scheme) => [
    { button: "Export", Example: ToastDefault, name: "default", scheme },
    { button: "Succeed", Example: ToastIntent, name: "intent", scheme },
    {
      button: "Archive project",
      Example: ToastWithAction,
      name: "with-action",
      scheme,
    },
  ]),
)(
  "open toast of $name, in $scheme",
  async ({ button, Example, name, scheme }) => {
    // the size of the card, so that the corner of the page is the card's
    await page.viewport(480, 270);
    const card = await renderCard(<Example />, scheme);

    // an example's queue outlives its test
    onTestFinished(() => page.getByRole("button", { name: "Close" }).click());
    await page.getByRole("button", { name: button }).click();

    await expect.element(page.getByRole("alertdialog")).toBeVisible();
    await card.toMatchScreenshot(`toast/${name}/open-toast-${scheme}`);
  },
);
