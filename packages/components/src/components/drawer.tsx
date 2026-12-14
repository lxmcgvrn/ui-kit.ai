import type { ComponentProps, HTMLProps } from 'react'
import type {
    DialogProps as RACDialogProps,
    ModalOverlayProps as RACModalOverlayProps,
} from 'react-aria-components'

import { X as IconX } from 'lucide-react'
import { useContext } from 'react'
import {
    Dialog as RACDialog,
    Modal as RACModal,
    ModalOverlay as RACModalOverlay,
    OverlayTriggerStateContext as RACOverlayTriggerStateContext,
} from 'react-aria-components'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

import { Button } from './button'
import { Heading } from './heading'

const drawerOverlayStyles = tv({
    base: [
        'fixed inset-0 z-50',
        'h-dvh w-dvw',
        // transition properties
        'transition-opacity duration-200',
        // entering
        'entering:ease-out entering:opacity-0',
        // exiting
        'exiting:ease-in exiting:opacity-0',
        'exiting:pointer-events-none', // ensure content behind is immediately interactive
    ],
})

const drawerPanelStyles = tv({
    base: [
        'fixed inset-y-0',
        'h-dvh w-full sm:w-96',
        'bg-base-raised border-default shadow-2xl',
        'forced-colors:bg-[Canvas]',
        // transition
        'transition-transform duration-200',
        'entering:ease-out',
        'exiting:ease-in',
        'exiting:pointer-events-none', // ensure content behind is immediately interactive
    ],
    variants: {
        side: {
            left: ['left-0 border-r', 'entering:-translate-x-full', 'exiting:-translate-x-full'],
            right: ['right-0 border-l', 'entering:translate-x-full', 'exiting:translate-x-full'],
        },
    },
})

type DrawerProps = Omit<RACModalOverlayProps, 'children' | 'className'> &
    Pick<RACDialogProps, 'aria-describedby' | 'aria-label' | 'aria-labelledby' | 'children'> & {
        /**
         * Extra classes for the sliding panel, e.g. to change its width.
         */
        className?: string
        /**
         * The edge of the screen the drawer slides in from.
         */
        side?: 'left' | 'right'
    }

/**
 * A drawer is a panel that slides in from the edge of the screen.
 */
export function Drawer({
    'aria-describedby': ariaDescribedBy,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledBy,
    children,
    className,
    isDismissable = true,
    side = 'right',
    ...props
}: DrawerProps) {
    return (
        <RACModalOverlay
            {...props}
            className={drawerOverlayStyles()}
            isDismissable={isDismissable}
        >
            <RACModal className={drawerPanelStyles({ className, side })}>
                <RACDialog
                    aria-describedby={ariaDescribedBy}
                    aria-label={ariaLabel}
                    aria-labelledby={ariaLabelledBy}
                    className='group/drawer flex h-full flex-col text-left !outline-0'
                >
                    {children}
                </RACDialog>
            </RACModal>
        </RACModalOverlay>
    )
}
Drawer.displayName = 'Drawer'

/**
 * A button to close the drawer.
 */
export function DrawerCloseButton(
    props: Omit<ComponentProps<typeof Button>, 'aria-label' | 'name' | 'type' | 'variant'>
) {
    const { close } = useContext(RACOverlayTriggerStateContext) ?? {}
    return (
        <Button
            {...props}
            aria-label='Close'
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
DrawerCloseButton.displayName = 'DrawerCloseButton'

/**
 * Wrapper to render scrollable content within the drawer.
 */
export function DrawerContent({ ref, ...props }: HTMLProps<HTMLDivElement>) {
    return (
        <div
            {...props}
            className={twMerge(
                'scrollbar-thin overflow-y-auto',
                'text-base',
                'shrink grow',
                // padding
                'p-4',
                'group-has-data-[drawer-footer]/drawer:pb-2',
                'group-has-data-[drawer-header]/drawer:pt-2',
                props.className
            )}
            data-drawer-content
            ref={ref}
        />
    )
}
DrawerContent.displayName = 'DrawerContent'

/**
 * Wrapper to pin content to the bottom of the drawer.
 */
export function DrawerFooter(props: HTMLProps<HTMLElement>) {
    return (
        <footer
            {...props}
            className={twMerge(
                'min-h-10',
                'flex shrink-0 items-center justify-between gap-2',
                // padding
                'p-4',
                'group-has-data-[drawer-content]/drawer:pt-2',
                props.className
            )}
            data-drawer-footer
        />
    )
}
DrawerFooter.displayName = 'DrawerFooter'

/**
 * Wrapper to render the drawer header.
 */
export function DrawerHeader(props: HTMLProps<HTMLElement>) {
    return (
        <header
            {...props}
            className={twMerge(
                'flex shrink-0 items-center justify-between gap-4',
                // padding
                'p-4',
                'group-has-data-[drawer-content]/drawer:pb-2',
                props.className
            )}
            data-drawer-header
        />
    )
}
DrawerHeader.displayName = 'DrawerHeader'

/**
 * Wraps a {@link Heading} in the `title` slot, which accessibly labels the
 * drawer.
 *
 * @note Without a {@link DrawerTitle}, pass `aria-label` or `aria-labelledby`
 * to the {@link Drawer} instead.
 */
export function DrawerTitle(props: Omit<ComponentProps<typeof Heading>, 'level' | 'slot'>) {
    return (
        <Heading
            {...props}
            className={twMerge('mb-0 truncate text-base', props.className)}
            level={3}
            slot='title'
        />
    )
}
DrawerTitle.displayName = 'DrawerTitle'
