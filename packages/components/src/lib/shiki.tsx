import type { ReactNode } from 'react'

import { Fragment } from 'react'
import { createHighlighterCore } from 'shiki/core'
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript'
import { bundledLanguages } from 'shiki/langs'

// Only these themes, and no WebAssembly, to keep the download small.
const shiki = createHighlighterCore({
    engine: createJavaScriptRegexEngine({ forgiving: true }),
    themes: [import('shiki/themes/github-dark.mjs'), import('shiki/themes/github-light.mjs')],
})

/**
 * Loads a language, and returns its highlighter. Unknown ones stay plain.
 */
export async function loadHighlighter(language: string): Promise<(code: string) => ReactNode> {
    if (!isBundled(language)) {
        return (code) => code
    }

    const highlighter = await shiki
    await highlighter.loadLanguage(bundledLanguages[language])

    return (code) =>
        highlighter
            .codeToTokens(code, {
                defaultColor: 'light-dark()',
                lang: language,
                themes: { dark: 'github-dark', light: 'github-light' },
            })
            .tokens.map((line, index) => (
                <Fragment key={index}>
                    {index > 0 && '\n'}
                    {line.map(({ content, htmlStyle, offset }) => (
                        <span
                            key={offset}
                            style={htmlStyle}
                        >
                            {content}
                        </span>
                    ))}
                </Fragment>
            ))
}

function isBundled(language: string): language is keyof typeof bundledLanguages {
    return Object.hasOwn(bundledLanguages, language)
}
