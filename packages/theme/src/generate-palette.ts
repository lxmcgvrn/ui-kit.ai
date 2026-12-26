import type { Hsl } from "culori";

import { SHADES } from "./shades";
import { Color } from "./types";

type Tone = "muted" | "vibrant";

/** Each color of a palette, in light and dark mode. The accent colors are vibrant in every palette. */
export function generatePalette(hsl: Hsl, tone: Tone) {
  return {
    [Color.BG_ACCENT_HI_CONTRAST]: getLightDark(
      hsl,
      Color.BG_ACCENT_HI_CONTRAST,
      "vibrant",
    ),
    [Color.BG_ACCENT_LO_CONTRAST]: getLightDark(
      hsl,
      Color.BG_ACCENT_LO_CONTRAST,
      "vibrant",
    ),
    [Color.BG_ACCENT_MD_CONTRAST]: getLightDark(
      hsl,
      Color.BG_ACCENT_MD_CONTRAST,
      "vibrant",
    ),
    [Color.BG_BASE]: getLightDark(hsl, Color.BG_BASE, tone),
    [Color.BG_BASE_RAISED]: getLightDark(hsl, Color.BG_BASE_RAISED, tone),
    [Color.BG_OVERLAY]: getLightDark(hsl, Color.BG_OVERLAY, tone),
    [Color.BG_TINT_HI_CONTRAST]: getLightDark(
      hsl,
      Color.BG_TINT_HI_CONTRAST,
      tone,
    ),
    [Color.BG_TINT_LO_CONTRAST]: getLightDark(
      hsl,
      Color.BG_TINT_LO_CONTRAST,
      tone,
    ),
    [Color.BG_TINT_MD_CONTRAST]: getLightDark(
      hsl,
      Color.BG_TINT_MD_CONTRAST,
      tone,
    ),
    [Color.BORDER_HI_CONTRAST]: getLightDark(
      hsl,
      Color.BORDER_HI_CONTRAST,
      tone,
    ),
    [Color.BORDER_LO_CONTRAST]: getLightDark(
      hsl,
      Color.BORDER_LO_CONTRAST,
      tone,
    ),
    [Color.BORDER_MD_CONTRAST]: getLightDark(
      hsl,
      Color.BORDER_MD_CONTRAST,
      tone,
    ),
    [Color.OUTLINE_FOCUS]: getLightDark(hsl, Color.OUTLINE_FOCUS, "vibrant"),
    [Color.TEXT_HI_CONTRAST]: getLightDark(hsl, Color.TEXT_HI_CONTRAST, tone),
    [Color.TEXT_LO_CONTRAST]: getLightDark(hsl, Color.TEXT_LO_CONTRAST, tone),
    [Color.TEXT_ON_ACCENT]: getLightDark(hsl, Color.TEXT_ON_ACCENT, "vibrant"),
    [Color.TEXT_PLACEHOLDER]: getLightDark(hsl, Color.TEXT_PLACEHOLDER, tone),
  };
}

function getLightDark(hsl: Hsl, color: Color, tone: Tone) {
  const { dark, light } = SHADES[color];

  return [light[tone](hsl), dark[tone](hsl)] as const;
}
