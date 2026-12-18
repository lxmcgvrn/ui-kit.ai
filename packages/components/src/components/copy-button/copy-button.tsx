'use client'

import { CheckIcon, CopyIcon } from 'lucide-react'
import { useRef, useState } from 'react'

import { Button, type ButtonProps } from '../button/button'
import { Tooltip, TooltipTrigger } from '../tooltip/tooltip'

export interface CopyButtonProps
    extends Omit<ButtonProps, 'children' | 'isIcon' | 'onPress' | 'value'> {
    /**
     * The text to copy.
     */
    value: string
}

/**
 * {@linkcode CopyButton} copies text to the clipboard when it's pressed, then shows a check to confirm that.
 */
export function CopyButton({ value, ...props }: CopyButtonProps) {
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
