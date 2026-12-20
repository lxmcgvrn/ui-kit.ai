'use client'

import type { ButtonRenderProps as RACButtonRenderProps } from 'react-aria-components'

import { IconCheck, IconCopy } from '@tabler/icons-react'
import { type ReactNode, useRef, useState } from 'react'

import { Button, type ButtonProps } from '../button/button'
import { Tooltip, TooltipTrigger } from '../tooltip/tooltip'

export interface CopyButtonProps extends Omit<
    ButtonProps,
    'children' | 'isIcon' | 'onPress' | 'value'
> {
    /**
     * The button's content, or a function of its state, such as to show a check once it copies.
     */
    children?:
        ((values: CopyButtonRenderProps & { defaultChildren: ReactNode }) => ReactNode) | ReactNode
    /**
     * The text to copy.
     */
    value: string
}

/**
 * {@linkcode CopyButton} copies text to the clipboard when it's pressed, then shows a check to confirm that.
 */
export function CopyButton({ children, value, ...props }: CopyButtonProps) {
    const [hasCopied, setHasCopied] = useState(false)
    const [isOpen, setIsOpen] = useState(false)
    const timeout = useRef<number>(undefined)
    // With no children, it's its own copy icon, named for what it does.
    const isIcon = children === undefined
    const defaultChildren = hasCopied ? <IconCheck aria-hidden /> : <IconCopy aria-hidden />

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
                    aria-label={isIcon ? 'Copy' : undefined}
                    variant='tertiary'
                    {...props}
                    isIcon={isIcon}
                    onPress={() => void copy()}
                >
                    {(values) =>
                        typeof children === 'function'
                            ? children({ ...values, defaultChildren, hasCopied })
                            : (children ?? defaultChildren)
                    }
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

export interface CopyButtonRenderProps extends RACButtonRenderProps {
    /**
     * Whether it copied its value in the last moment.
     */
    hasCopied: boolean
}
