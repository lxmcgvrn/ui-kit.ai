'use client'

import type {
    PopoverProps as AriaPopoverProps,
    DialogProps as RACDialogProps,
} from 'react-aria-components'

import {
    Popover as AriaPopover,
    composeRenderProps,
    Dialog,
    OverlayArrow,
    PopoverContext,
    useSlottedContext,
} from 'react-aria-components'
import { tv, twMerge } from 'tailwind-variants'

import type { Button } from '../button/button'

/* -----------------------------------------------------------------------------
 * Popover
 * ---------------------------------------------------------------------------*/

export interface PopoverProps extends Omit<AriaPopoverProps, 'children'> {
    /**
     * The popover's content.
     */
    children: React.ReactNode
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
    const popoverContext = useSlottedContext(PopoverContext)
    const isSubmenu = popoverContext?.trigger === 'SubmenuTrigger'
    let offset = showArrow === true ? 12 : 8
    offset = isSubmenu ? offset - 6 : offset
    return (
        <AriaPopover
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
                <OverlayArrow className='group'>
                    <svg
                        className='group-placement-left:-rotate-90 group-placement-right:rotate-90
                            group-placement-bottom:rotate-180 block fill-(--theme-default-bg-base-raised)
                            stroke-(--theme-default-border-default) stroke-1 forced-colors:fill-[Canvas]
                            forced-colors:stroke-[ButtonBorder]'
                        height={12}
                        viewBox='0 0 12 12'
                        width={12}
                    >
                        <path d='M0 0 L6 6 L12 0' />
                    </svg>
                </OverlayArrow>
            )}
            {children}
        </AriaPopover>
    )
}
Popover.displayName = 'Popover'

const popoverStyles = tv({
    base: [
        'bg-base-raised rounded-sm',
        'text-hi-contrast shadow-2xl forced-colors:bg-[Canvas]',
        'border-default border',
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

/* -----------------------------------------------------------------------------
 * PopoverDialog
 * ---------------------------------------------------------------------------*/

export interface PopoverDialogProps extends RACDialogProps {}

/**
 * {@linkcode PopoverDialog} is a dialog inside a {@linkcode Popover}.
 */
export function PopoverDialog(props: PopoverDialogProps) {
    return (
        <Dialog
            {...props}
            className={twMerge(props.className, 'p-4 outline-0')}
        />
    )
}
PopoverDialog.displayName = 'PopoverDialog'
