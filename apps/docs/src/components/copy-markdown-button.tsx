'use client'

import { Button } from '@ui-kit.ai/components'
import { CheckIcon, CopyIcon } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

/** Copies the Markdown that `write-markdown.ts` puts beside each built page. */
export function CopyMarkdownButton({ className }: { className?: string }) {
    const pathname = usePathname()
    const [hasCopied, setHasCopied] = useState(false)

    const copy = async () => {
        // Safari only allows a copy that starts before the file has loaded.
        const markdown = fetchMarkdown(`${pathname}.md`)

        try {
            await navigator.clipboard.write([new ClipboardItem({ 'text/plain': markdown })])
        } catch {
            return
        }

        setHasCopied(true)
        setTimeout(() => {
            setHasCopied(false)
        }, 1500)
    }

    return (
        <div className={className}>
            <Button
                onPress={() => void copy()}
                slotLeft={hasCopied ? <CheckIcon /> : <CopyIcon />}
                variant='secondary'
            >
                Copy markdown
            </Button>
            <span
                className='sr-only'
                role='status'
            >
                {hasCopied ? 'Copied' : ''}
            </span>
        </div>
    )
}

async function fetchMarkdown(url: string) {
    const response = await fetch(url)
    if (!response.ok) throw new Error(`Cannot load ${url}`)

    return new Blob([await response.text()], { type: 'text/plain' })
}
