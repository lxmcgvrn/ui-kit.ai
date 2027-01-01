/* eslint-disable perfectionist/sort-objects */
import type { Hsl } from "culori";

import { converter } from "culori";

import type { ColorPaletteInput } from "./types";

import { generateThemeVars } from "./css-vars";
import { generatePalette } from "./generate-palette";
import { PRESETS } from "./presets";
import { genIntentUtils } from "./tw-utils/intent";

export const DEFAULT_COLOR_PALETTE_INPUT = PRESETS.professional;

export class ColorPalette {
  public accentHsl: Hsl;
  public errorHsl: Hsl;
  public successHsl: Hsl;
  public warningHsl: Hsl;
  private readonly vendorToHsl = converter("hsl");

  constructor({ accent, error, success, warning }: ColorPaletteInput) {
    this.accentHsl = this._clrHexToHsl(accent);
    this.successHsl = this._clrHexToHsl(success);
    this.warningHsl = this._clrHexToHsl(warning);
    this.errorHsl = this._clrHexToHsl(error);
  }

  public css({
    overrideTwColors,
    selector,
  }: {
    overrideTwColors: boolean;
    selector: string;
  }) {
    return `
${selector} {
    ${overrideTwColors ? `--color-*: initial; /* override/reset tailwind colors */` : ""}
${generateThemeVars({
  default: generatePalette(this.accentHsl, "muted"),
  info: generatePalette(this.accentHsl, "vibrant"),
  error: generatePalette(this.errorHsl, "vibrant"),
  success: generatePalette(this.successHsl, "vibrant"),
  warning: generatePalette(this.warningHsl, "vibrant"),
})}
}
@utility bg-* {
  background-color: --value(--theme-default-bg-*, [color]);
  background-color: --alpha(--value(--theme-default-bg-*, [color]) / calc(--modifier(integer) * 1%));
}
/* Also changes the text and tints on it, so that they stay readable, and hover and press show. */
@utility bg-accent-* {
  background-color: --value(--theme-default-bg-accent-*);
  background-color: --alpha(--value(--theme-default-bg-accent-*) / calc(--modifier(integer) * 1%));
  --theme-default-text-hi-contrast: var(--theme-default-on-accent);
  --theme-default-text-lo-contrast: var(--theme-default-on-accent);
  --theme-default-text-placeholder: var(--theme-default-on-accent);
  --theme-default-bg-tint-lo-contrast: var(--theme-default-bg-accent-md-contrast);
  --theme-default-bg-tint-md-contrast: var(--theme-default-bg-accent-hi-contrast);
  --theme-default-bg-tint-hi-contrast: var(--theme-default-bg-accent-hi-contrast);
}
@utility text-* {
  color: --value(--theme-default-text-*, [color]);
  color: --alpha(--value(--theme-default-text-*, [color]) / calc(--modifier(integer) * 1%));
}
@utility border-* {
  border-color: --value(--theme-default-border-*, [color]);
  border-color: --alpha(--value(--theme-default-border-*, [color]) / calc(--modifier(integer) * 1%));
}
@utility outline-* {
  outline-color: --value(--theme-default-outline-*, [color]);
  outline-color: --alpha(--value(--theme-default-outline-*, [color]) / calc(--modifier(integer) * 1%));
}

${genIntentUtils()}
`;
  }

  private _clrHexToHsl(hex: string): Hsl {
    const hslRepr = this.vendorToHsl(hex);
    if (hslRepr == null) {
      throw new Error(`Invalid hex color: ${hex}`);
    }
    return hslRepr;
  }
}
