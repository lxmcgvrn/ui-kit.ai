'use client'

import type { ComponentProps } from 'react'

import { CheckIcon, CopyIcon } from 'lucide-react'
import { useRef, useState } from 'react'

import { Button } from '../button/button'
import { Tooltip, TooltipTrigger } from '../tooltip/tooltip'

/**
 * An icon button that copies text to the clipboard, then confirms it.
 */
export function CopyButton({
    value,
    ...props
}: Omit<ComponentProps<typeof Button>, 'children' | 'isIcon' | 'onPress' | 'value'> & {
    /**
     * The text to copy.
     */
    value: string
}) {
    const [hasCopied, setHasCopied] = useState(false)
    const [isOpen, setIsOpen] = useState(false)
    const timeout = useRef<number>(undefined)

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(value)
        } catch {
            return
        }

        setHasCopied(true)
        window.clearTimeout(timeout.current)
        timeout.current = window.setTimeout(() => {
            setHasCopied(false)
        }, 1500)
    }

    return (
        <>
            <TooltipTrigger
                isOpen={isOpen || hasCopied}
                onOpenChange={setIsOpen}
            >
                <Button
                    aria-label='Copy'
                    variant='tertiary'
                    {...props}
                    isIcon
                    onPress={() => void copy()}
                >
                    {hasCopied ? <CheckIcon /> : <CopyIcon />}
                </Button>
                <Tooltip placement='top'>{hasCopied ? 'Copied' : 'Copy'}</Tooltip>
            </TooltipTrigger>
            {/* Screen readers don't announce a tooltip that opens by itself. */}
            <span
                className='sr-only'
                role='status'
            >
                {hasCopied ? 'Copied' : ''}
            </span>
        </>
    )
}
CopyButton.displayName = 'CopyButton'
