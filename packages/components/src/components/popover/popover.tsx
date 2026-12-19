'use client'

import type { ForwardedRef } from 'react'
import type {
    DialogProps as RACDialogProps,
    PopoverProps as RACPopoverProps,
} from 'react-aria-components'

import {
    composeRenderProps,
    Dialog as RACDialog,
    OverlayArrow as RACOverlayArrow,
    Popover as RACPopover,
    PopoverContext as RACPopoverContext,
    useSlottedContext,
} from 'react-aria-components'
import { tv, twMerge } from 'tailwind-variants'

import type { Button } from '../button/button'

/* -----------------------------------------------------------------------------
 * Popover
 * ---------------------------------------------------------------------------*/

export interface PopoverProps extends Omit<RACPopoverProps, 'children'> {
    /**
     * The popover's content.
     */
    children: React.ReactNode
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLElement>
    /**
     * Whether to show an arrow that points at the trigger.
     */
    showArrow?: boolean
}

/**
 * {@linkcode Popover} is an overlay positioned next to the element that opens it, such as a {@linkcode Button} or a
 * field.
 *
 * @see https://react-aria.adobe.com/Popover
 */
export function Popover({ children, className, showArrow, ...props }: PopoverProps) {
    const popoverContext = useSlottedContext(RACPopoverContext)
    const isSubmenu = popoverContext?.trigger === 'SubmenuTrigger'
    let offset = showArrow === true ? 12 : 8
    offset = isSubmenu ? offset - 6 : offset
    return (
        <RACPopover
            offset={offset}
            {...props}
            className={composeRenderProps(className, (className, renderProps) =>
                popoverStyles({
                    ...renderProps,
                    className,
                })
            )}
        >
            {(showArrow ?? false) && (
                <RACOverlayArrow className='group'>
                    <svg
                        className={arrowStyles()}
                        height={12}
                        viewBox='0 0 12 12'
                        width={12}
                    >
                        <path d='M0 0 L6 6 L12 0' />
                    </svg>
                </RACOverlayArrow>
            )}
            {children}
        </RACPopover>
    )
}
Popover.displayName = 'Popover'

const popoverStyles = tv({
    base: [
        'bg-base-raised rounded-sm',
        'text-hi-contrast shadow-2xl forced-colors:bg-[Canvas]',
        'border-lo-contrast border',
        // transition
        'transition-[opacity,translate] duration-200 ease-out will-change-transform',
        'translate-y-0',
        'translate-x-0',
        // transform origin
        '[--origin-x:0]',
        '[--origin-y:0]',
        // placement
        'placement-top:[--origin-y:var(--spacing)]',
        'placement-right:[--origin-x:--spacing(-1)]',
        'placement-bottom:[--origin-y:--spacing(-1)]',
        'placement-left:[--origin-x:var(--spacing)]',
        // entering
        'entering:opacity-0',
        'entering:translate-y-(--origin-y)',
        'entering:translate-x-(--origin-x)',
        // exiting
        'exiting:ease-in',
        'exiting:opacity-0',
        'exiting:translate-y-(--origin-y)',
        'exiting:translate-x-(--origin-x)',
        'exiting:pointer-events-none', // ensure content behind is immediately interactive
    ],
})

const arrowStyles = tv({
    base: [
        'block fill-(--theme-default-bg-base-raised)',
        'stroke-(--theme-default-border-lo-contrast) stroke-1',
        'group-placement-left:-rotate-90',
        'group-placement-right:rotate-90',
        'group-placement-bottom:rotate-180',
        'forced-colors:fill-[Canvas] forced-colors:stroke-[ButtonBorder]',
    ],
})

/* -----------------------------------------------------------------------------
 * PopoverDialog
 * ---------------------------------------------------------------------------*/

export interface PopoverDialogProps extends RACDialogProps {
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLElement>
}

/**
 * {@linkcode PopoverDialog} is a dialog inside a {@linkcode Popover}.
 */
export function PopoverDialog(props: PopoverDialogProps) {
    return (
        <RACDialog
            {...props}
            className={twMerge('p-4 outline-0', props.className)}
        />
    )
}
PopoverDialog.displayName = 'PopoverDialog'
