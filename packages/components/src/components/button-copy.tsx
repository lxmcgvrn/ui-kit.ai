import type { ComponentProps } from 'react'

import { CheckIcon, CopyIcon } from 'lucide-react'

import { useCopyConfirmation } from '../hooks/use-copy-confirmation'
import { Button } from './button'

/**
 * Props for a `ButtonCopy`.
 */
export type ButtonCopyProps = Omit<
    ComponentProps<typeof Button>,
    'children' | 'isIcon' | 'onPress' | 'slotLeft'
> & {
    /**
     * Names what pressing copies, since the icon says nothing on its own.
     */
    'aria-label': string
    /**
     * Builds the string to copy. Runs on press, not on render.
     */
    getValue: () => string
}

/**
 * An icon button that copies a value to the clipboard, then confirms it on
 * screen and to screen readers.
 */
export function ButtonCopy({ getValue, ...props }: ButtonCopyProps) {
    const { confirmCopy, hasCopied } = useCopyConfirmation()

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(getValue())
        } catch {
            return
        }

        confirmCopy()
    }

    return (
        <>
            <Button
                {...props}
                isIcon
                onPress={() => void copy()}
            >
                {hasCopied ? <CheckIcon /> : <CopyIcon />}
            </Button>
            {/* Screen readers hear nothing from the icon swap, so say it. */}
            <span
                className='sr-only'
                role='status'
            >
                {hasCopied ? 'Copied' : ''}
            </span>
        </>
    )
}
ButtonCopy.displayName = 'ButtonCopy'
