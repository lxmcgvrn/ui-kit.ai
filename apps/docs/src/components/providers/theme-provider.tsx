'use client'

import type { ColorPaletteInput } from '@ui-kit.ai/theme'
import type { Dispatch, SetStateAction } from 'react'

import { createContext, useState } from 'react'

/** A theme the reader made on the theme page. */
interface Theme {
    colors: ColorPaletteInput
    css: string
}

/** The reader's theme, or `null` for the default, whose CSS is in the stylesheet. */
export const ThemeContext = createContext<[null | Theme, Dispatch<SetStateAction<null | Theme>>]>([
    null,
    () => {},
])

/** Keeps the reader's theme as they go from page to page. */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [theme, setTheme] = useState<null | Theme>(null)

    return (
        <ThemeContext.Provider value={[theme, setTheme]}>
            {theme && <style dangerouslySetInnerHTML={{ __html: theme.css }} />}
            {children}
        </ThemeContext.Provider>
    )
}
