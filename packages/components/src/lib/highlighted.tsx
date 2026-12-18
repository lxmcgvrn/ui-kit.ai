import type { ReactNode } from 'react'

import { Suspense, use } from 'react'

export interface HighlightedProps {
    /**
     * The code to show.
     */
    children: string
    /**
     * The language to highlight, such as `tsx`.
     */
    language: string
}

/**
 * Highlights code outside server components. Shiki loads with the first code
 * shown.
 */
export function Highlighted(props: HighlightedProps) {
    return (
        <Suspense fallback={props.children}>
            <Tokens {...props} />
        </Suspense>
    )
}
Highlighted.displayName = 'Highlighted'

type Highlighter = (code: string) => ReactNode

const highlighters = new Map<string, Promise<Highlighter>>()

function getHighlighter(language: string) {
    const highlighter =
        highlighters.get(language) ??
        import('./shiki')
            .then(({ loadHighlighter }) => loadHighlighter(language))
            // Plain code is still readable, so a failed download isn't an error.
            .catch((): Highlighter => (code) => code)
    highlighters.set(language, highlighter)

    return highlighter
}

function Tokens({ children, language }: HighlightedProps) {
    return use(getHighlighter(language))(children)
}
Tokens.displayName = 'Tokens'
