import type { ComponentProps, HTMLProps } from 'react'
import type {
  DialogProps as RACDialogProps,
  DialogTriggerProps as RACDialogTriggerProps,
  ModalOverlayProps as RACModalOverlayProps,
} from 'react-aria-components'

import { LucideX } from 'lucide-react'
import {
  composeRenderProps,
  Dialog as RACDialog,
  DialogTrigger as RACDialogTrigger,
  Modal as RACModal,
  ModalOverlay as RACModalOverlay,
} from 'react-aria-components'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

import { Button } from '../button/button'
import { Heading } from '../heading/heading'
import { ScrollArea, type ScrollAreaProps } from '../scroll-area/scroll-area'

/* -------------------------------------------------------------------------------------------------
 * Drawer
 * -----------------------------------------------------------------------------------------------*/

export interface DrawerProps
  extends Omit<RACModalOverlayProps, 'children' | 'className'>,
    Pick<RACDialogProps, 'aria-describedby' | 'aria-label' | 'aria-labelledby' | 'role'> {
  /** Drawer body, or a render function that receives `close`. */
  children: RACDialogProps['children']

  /** Styles the sliding panel — override its width here. */
  className?: RACModalOverlayProps['className']

  /** The edge the panel slides in from. */
  side?: 'left' | 'right'
}

/** A drawer is a panel that slides in from the edge of the screen. */
export function Drawer({
  'aria-describedby': ariaDescribedBy,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  children,
  className,
  isDismissable = true,
  role,
  side = 'right',
  ...props
}: DrawerProps) {
  // Transparent, so the page behind stays readable.
  return (
    <RACModalOverlay
      {...props}
      className='exiting:pointer-events-none fixed inset-0 z-50 h-dvh w-dvw'
      isDismissable={isDismissable}
    >
      <RACModal className={composeRenderProps(className, (className) => panelStyles({ className, side }))}>
        <RACDialog
          aria-describedby={ariaDescribedBy}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          className='group/drawer flex h-full flex-col text-left outline-0'
          role={role}
        >
          {children}
        </RACDialog>
      </RACModal>
    </RACModalOverlay>
  )
}
Drawer.displayName = 'Drawer'

const panelStyles = tv({
  base: [
    'fixed inset-y-0 h-dvh w-full sm:w-96',
    'bg-surface-2 text-accent-12 border-accent-a4 shadow-2xl forced-colors:bg-[Canvas]',
    // transition
    'ease-out-expo transition-transform duration-500',
    'exiting:pointer-events-none', // keeps content behind interactive during exit
  ],
  variants: {
    side: {
      left: ['left-0 border-r', 'entering:-translate-x-full', 'exiting:-translate-x-full'],
      right: ['right-0 border-l', 'entering:translate-x-full', 'exiting:translate-x-full'],
    },
  },
})

/* -------------------------------------------------------------------------------------------------
 * Drawer close button
 * -----------------------------------------------------------------------------------------------*/

export interface DrawerCloseButtonProps extends Omit<ComponentProps<typeof Button>, 'aria-label' | 'name' | 'type' | 'variant'> {}

/** A button to close the drawer. */
export function DrawerCloseButton(props: DrawerCloseButtonProps) {
  return (
    <Button
      {...props}
      aria-label='Close'
      isIcon
      name='close'
      slot='close'
      type='button'
      variant='tertiary'
    >
      <LucideX />
    </Button>
  )
}
DrawerCloseButton.displayName = 'DrawerCloseButton'

/* -------------------------------------------------------------------------------------------------
 * Drawer content
 * -----------------------------------------------------------------------------------------------*/

export interface DrawerContentProps extends ScrollAreaProps {}

/** Wrapper to render scrollable content within the drawer. */
export function DrawerContent(props: DrawerContentProps) {
  return (
    <ScrollArea
      {...props}
      className={twMerge(
        'shrink grow p-4 text-base',
        'group-has-data-[drawer-footer]/drawer:pb-2 group-has-data-[drawer-header]/drawer:pt-2',
        props.className
      )}
      data-drawer-content
    />
  )
}
DrawerContent.displayName = 'DrawerContent'

/* -------------------------------------------------------------------------------------------------
 * Drawer footer
 * -----------------------------------------------------------------------------------------------*/

export interface DrawerFooterProps extends HTMLProps<HTMLElement> {}

/** Wrapper to pin content to the bottom of the drawer. */
export function DrawerFooter(props: DrawerFooterProps) {
  return (
    <footer
      {...props}
      className={twMerge(
        'flex min-h-10 shrink-0 items-center justify-between gap-2 p-4',
        'group-has-data-[drawer-content]/drawer:pt-2',
        props.className
      )}
      data-drawer-footer
    />
  )
}
DrawerFooter.displayName = 'DrawerFooter'

/* -------------------------------------------------------------------------------------------------
 * Drawer header
 * -----------------------------------------------------------------------------------------------*/

export interface DrawerHeaderProps extends HTMLProps<HTMLElement> {}

/** Wrapper to render the drawer header. */
export function DrawerHeader(props: DrawerHeaderProps) {
  return (
    <header
      {...props}
      className={twMerge(
        'flex shrink-0 items-center justify-between gap-4 p-4',
        'group-has-data-[drawer-content]/drawer:pb-2',
        props.className
      )}
      data-drawer-header
    />
  )
}
DrawerHeader.displayName = 'DrawerHeader'

/* -------------------------------------------------------------------------------------------------
 * Drawer title
 * -----------------------------------------------------------------------------------------------*/

export interface DrawerTitleProps extends Omit<ComponentProps<typeof Heading>, 'level' | 'slot'> {}

/** A {@link Heading} in the `title` slot, labelling the drawer. */
export function DrawerTitle(props: DrawerTitleProps) {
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

/* -------------------------------------------------------------------------------------------------
 * Drawer trigger
 * -----------------------------------------------------------------------------------------------*/

export interface DrawerTriggerProps extends RACDialogTriggerProps {}

/** DrawerTrigger opens a drawer when the user presses its trigger element. */
export function DrawerTrigger(props: DrawerTriggerProps) {
  return <RACDialogTrigger {...props} />
}
DrawerTrigger.displayName = 'DrawerTrigger'
