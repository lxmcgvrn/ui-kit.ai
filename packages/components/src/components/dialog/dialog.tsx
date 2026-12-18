'use client'

import type { HTMLProps, ReactNode } from 'react'
import type {
    DialogProps as RACDialogProps,
    DialogTriggerProps as RACDialogTriggerProps,
    ModalOverlayProps as RACModalOverlayProps,
} from 'react-aria-components'

import { X as IconX } from 'lucide-react'
import { useContext } from 'react'
import {
    Dialog as RACDialog,
    DialogTrigger as RACDialogTrigger,
    Modal as RACModal,
    ModalOverlay as RACModalOverlay,
    OverlayTriggerStateContext as RACOverlayTriggerStateContext,
} from 'react-aria-components'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

import { Button, type ButtonProps } from '../button/button'
import { Heading, type HeadingProps } from '../heading/heading'

const modalOverlayStyles = tv({
    base: [
        'fixed inset-0 z-50',
        'h-dvh w-dvw',
        'flex items-center justify-center text-center',
        // 'bg-[#000000]/25 backdrop-blur-3xl',
        // transition properties
        'transition-opacity ease-out',
        // entering
        'entering:opacity-0',
        // exiting
        'exiting:opacity-0',
        'exiting:pointer-events-none', // ensure content behind is immediately interactive
    ],
})

const modalStyles = tv({
    base: [
        'h-dvh w-dvw md:h-auto md:max-h-[75dvh] md:w-auto',
        'flex items-center justify-center',
        'relative',
        'forced-colors:bg-[Canvas]',
        // transition
        'transition-transform duration-200',
        // entering
        // 'md:entering:translate-y-4',
        'entering:ease-out',
        'md:entering:scale-95',
        // exiting
        // 'md:exiting:translate-y-4',
        'entering:ease-in',
        'md:entering:scale-98',
        'exiting:pointer-events-none', // ensure content behind is immediately interactive
    ],
})

const dialogStyles = tv({
    base: [
        'group/dialog',
        'flex flex-col',
        'md:shadow-2xl',
        '!outline-0',
        'relative',
        'text-left',
        'bg-base-raised',
        // height
        'h-dvh max-h-dvh md:h-[unset]',
        'w-full max-w-[100dvw]',
        // border
        'rounded-none md:rounded-lg',
        'sm:max-sm:border-0',
        'border-default border',
        '[[data-placement]>&]:p-4',
    ],
    variants: {
        width: {
            lg: 'md:w-[max(50rem,50dvw)]',
            md: 'md:w-[max(35rem,35dvw)]',
            sm: 'md:w-96',
        },
    },
})

export interface DialogProps extends RACDialogProps {
    /**
     * How wide the dialog is on larger screens. On small screens, it fills the width.
     */
    width?: 'lg' | 'md' | 'sm'
}

/**
 * A dialog is an overlay shown above other content in an application.
 */
export function Dialog({ width = 'sm', ...props }: DialogProps) {
    return (
        <RACDialog
            {...props}
            className={twMerge(dialogStyles({ width }), props.className)}
        />
    )
}
Dialog.displayName = 'Dialog'

export interface DialogCloseButtonProps
    extends Omit<ButtonProps, 'aria-label' | 'name' | 'type' | 'variant'> {}

/**
 * A button that closes its {@linkcode Dialog}.
 */
export function DialogCloseButton(props: DialogCloseButtonProps) {
    const { close } = useContext(RACOverlayTriggerStateContext) ?? {}
    return (
        <Button
            {...props}
            aria-label='Close'
            className={(rp) =>
                twMerge(
                    typeof props.className === 'function' ? props.className(rp) : props.className
                )
            }
            isIcon
            name='close'
            onPress={(e) => {
                props.onPress?.(e)
                close?.()
            }}
            type='button'
            variant='tertiary'
        >
            <IconX />
        </Button>
    )
}
DialogCloseButton.displayName = 'DialogCloseButton'

export interface DialogContentProps extends HTMLProps<HTMLDivElement> {}

/**
 * The scrollable content of a {@linkcode Dialog}.
 */
export function DialogContent({ ref, ...props }: DialogContentProps) {
    return (
        <div
            {...props}
            className={twMerge(
                'scrollbar-thin overflow-y-auto',
                'text-base',
                'shrink grow',
                // padding
                'p-4',
                'group-has-data-[dialog-footer]/dialog:pb-2',
                'group-has-data-[dialog-header]/dialog:pt-2',
                props.className
            )}
            data-dialog-content
            ref={ref}
        />
    )
}
DialogContent.displayName = 'DialogContent'

export interface DialogFooterProps extends HTMLProps<HTMLElement> {}

/**
 * The bottom of a {@linkcode Dialog}, below its content, usually for actions.
 */
export function DialogFooter({ children, ...props }: DialogFooterProps) {
    return (
        <footer
            {...props}
            className={twMerge(
                'min-h-10',
                'flex shrink-0 items-center justify-between gap-2',
                // padding
                'p-4',
                'group-has-data-[dialog-content]/dialog:pt-2',
                props.className
            )}
            data-dialog-header
        >
            {children}
        </footer>
    )
}
DialogFooter.displayName = 'DialogFooter'

export interface DialogHeaderProps extends HTMLProps<HTMLElement> {}

/**
 * The top of a {@linkcode Dialog}, which holds its title.
 */
export function DialogHeader(props: DialogHeaderProps) {
    return (
        <header
            {...props}
            className={twMerge(
                'flex shrink-0 items-center justify-between gap-4',
                // padding
                'p-4',
                'group-has-data-[dialog-content]/dialog:pb-2',
                props.className
            )}
            data-dialog-header
        />
    )
}
DialogHeader.displayName = 'DialogHeader'

export interface DialogTitleProps extends Omit<HeadingProps, 'level' | 'slot'> {}

/**
 * The heading of a {@linkcode Dialog}, which names it for screen readers. Without one, give the {@linkcode Dialog} an
 * `aria-label`.
 */
export function DialogTitle({ children, ...props }: DialogTitleProps) {
    return (
        <Heading
            {...props}
            className={twMerge('mb-0 truncate text-base', props.className)}
            level={3}
            slot='title'
        >
            {children}
        </Heading>
    )
}
DialogTitle.displayName = 'DialogTitle'

export interface DialogTriggerProps extends RACDialogTriggerProps {
    /**
     * The element that opens the dialog, and the dialog.
     */
    children: ReactNode
}

/**
 * A {@linkcode DialogTrigger} opens a dialog when a trigger element is pressed.
 */
export function DialogTrigger(props: DialogTriggerProps) {
    return <RACDialogTrigger {...props} />
}
DialogTrigger.displayName = 'DialogTrigger'

export interface DialogModalProps extends RACModalOverlayProps {}

/**
 * The modal that holds a {@linkcode Dialog}, which blocks the rest of the page.
 */
export function DialogModal({ isDismissable = true, ...props }: DialogModalProps) {
    return (
        <RACModal
            {...props}
            className={(renderProps) =>
                twMerge(
                    modalStyles(),
                    typeof props.className === 'function'
                        ? props.className(renderProps)
                        : props.className
                )
            }
            isDismissable={isDismissable}
        />
    )
}
DialogModal.displayName = 'DialogModal'

export interface DialogModalOverlayProps extends Omit<RACModalOverlayProps, 'className'> {}

/**
 * The overlay that dims the page behind a {@linkcode DialogModal}.
 */
export function DialogModalOverlay({ isDismissable = true, ...props }: DialogModalOverlayProps) {
    return (
        <RACModalOverlay
            {...props}
            className={modalOverlayStyles()}
            isDismissable={isDismissable}
        />
    )
}
DialogModalOverlay.displayName = 'DialogModalOverlay'
