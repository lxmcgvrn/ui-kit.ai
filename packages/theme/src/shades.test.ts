import { wcagContrast } from "culori";
import { expect, test } from "vitest";

import { ColorPalette } from "./palette";
import { PRESETS } from "./presets";
import { SHADES } from "./shades";
import { Color } from "./types";

const accents = Object.entries(PRESETS).flatMap(([preset, colors]) => {
  const { accentHsl, errorHsl, successHsl, warningHsl } = new ColorPalette(
    colors,
  );

  return Object.entries({
    accentHsl,
    errorHsl,
    successHsl,
    warningHsl,
  }).flatMap(([name, hsl]) =>
    (["dark", "light"] as const).map((mode) => ({ hsl, mode, name, preset })),
  );
});

test.each(accents)(
  "text has more contrast with each step of $preset's $name, in $mode mode",
  ({ hsl, mode }) => {
    const contrast = (color: Color) =>
      wcagContrast(
        SHADES[color][mode].vibrant(hsl),
        SHADES[Color.TEXT_ON_ACCENT][mode].vibrant(hsl),
      );
    const md = contrast(Color.BG_ACCENT_MD_CONTRAST);

    expect(contrast(Color.BG_ACCENT_LO_CONTRAST)).toBeLessThan(md);
    expect(contrast(Color.BG_ACCENT_HI_CONTRAST)).toBeGreaterThan(md);
  },
);
