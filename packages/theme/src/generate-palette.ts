import type { Hsl } from 'culori'

import { SHADES } from './shades'
import { Color } from './types'

export function generatePalette(
    color: Hsl,
    {
        shouldUseVibrantShades,
    }: {
        /**
         * If true, vibrant shades will be used for
         * non-accent colors (e.g. bg, tint, text)
         */
        shouldUseVibrantShades: boolean
    }
) {
    const tone = shouldUseVibrantShades ? 'vibrant' : 'muted'

    /** A color's light and dark shades. Accent colors are always vibrant. */
    const shades = (name: Color, nameTone: 'muted' | 'vibrant' = tone) =>
        [SHADES[name].light[nameTone](color), SHADES[name].dark[nameTone](color)] as const

    return {
        [Color.BG_BASE]: shades(Color.BG_BASE),
        [Color.BG_BASE_RAISED]: shades(Color.BG_BASE_RAISED),
        [Color.BG_PRIMARY]: shades(Color.BG_PRIMARY, 'vibrant'),
        [Color.BG_PRIMARY_HOVER]: shades(Color.BG_PRIMARY_HOVER, 'vibrant'),
        [Color.BG_TINT]: shades(Color.BG_TINT),
        [Color.BORDER_DEFAULT]: shades(Color.BORDER_DEFAULT),
        [Color.BORDER_FIELD]: shades(Color.BORDER_FIELD),
        [Color.BORDER_FIELD_HOVER]: shades(Color.BORDER_FIELD_HOVER),
        [Color.TEXT_ACCENT]: shades(Color.TEXT_ACCENT, 'vibrant'),
        [Color.TEXT_HI_CONTRAST]: shades(Color.TEXT_HI_CONTRAST),
        [Color.TEXT_LO_CONTRAST]: shades(Color.TEXT_LO_CONTRAST),
        [Color.TEXT_PLACEHOLDER]: shades(Color.TEXT_PLACEHOLDER),
    } as const
}
