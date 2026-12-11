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
 * Dialog
 * -----------------------------------------------------------------------------------------------*/

export interface DialogProps extends RACDialogProps {
  /** Controls the width of the dialog on viewports wider than `md`. */
  width?: 'lg' | 'md' | 'sm'
}

/** A dialog is an overlay shown above other content in an application. */
export function Dialog({ className, width = 'sm', ...props }: DialogProps) {
  return (
    <RACDialog
      {...props}
      className={dialogStyles({ className, width })}
    />
  )
}
Dialog.displayName = 'Dialog'

const dialogStyles = tv({
  base: [
    'group/dialog relative flex flex-col text-left outline-0',
    'bg-surface-4 border-accent-a4 border md:shadow-2xl',
    'h-dvh max-h-dvh w-full max-w-[100dvw] rounded-none md:h-[unset] md:rounded-lg',
    '[[data-placement]>&]:p-4',
    // transition
    'ease-out-expo transition-opacity duration-500',
    'group-data-entering/modal:opacity-0',
    'group-data-exiting/modal:opacity-0',
  ],
  variants: {
    width: {
      lg: 'md:w-[max(50rem,50dvw)]',
      md: 'md:w-[max(35rem,35dvw)]',
      sm: 'md:w-96',
    },
  },
})

/* -------------------------------------------------------------------------------------------------
 * Dialog close button
 * -----------------------------------------------------------------------------------------------*/

/** A button to close the dialog. */
export function DialogCloseButton(props: Omit<ComponentProps<typeof Button>, 'aria-label' | 'name' | 'type' | 'variant'>) {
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
DialogCloseButton.displayName = 'DialogCloseButton'

/* -------------------------------------------------------------------------------------------------
 * Dialog content
 * -----------------------------------------------------------------------------------------------*/

/** Wrapper to render scrollable content within the dialog. */
export function DialogContent(props: ScrollAreaProps) {
  return (
    <ScrollArea
      {...props}
      className={twMerge(
        'shrink grow p-4 text-base',
        'group-has-data-[dialog-footer]/dialog:pb-2 group-has-data-[dialog-header]/dialog:pt-2',
        props.className
      )}
      data-dialog-content
    />
  )
}
DialogContent.displayName = 'DialogContent'

/* -------------------------------------------------------------------------------------------------
 * Dialog footer
 * -----------------------------------------------------------------------------------------------*/

/** Wrapper to pin content to the bottom of the dialog. */
export function DialogFooter(props: HTMLProps<HTMLElement>) {
  return (
    <footer
      {...props}
      className={twMerge(
        'flex min-h-10 shrink-0 items-center justify-between gap-2 p-4',
        'group-has-data-[dialog-content]/dialog:pt-2',
        props.className
      )}
      data-dialog-footer
    />
  )
}
DialogFooter.displayName = 'DialogFooter'

/* -------------------------------------------------------------------------------------------------
 * Dialog header
 * -----------------------------------------------------------------------------------------------*/

/** Wrapper to render the dialog header. */
export function DialogHeader(props: HTMLProps<HTMLElement>) {
  return (
    <header
      {...props}
      className={twMerge(
        'flex shrink-0 items-center justify-between gap-4 p-4',
        'group-has-data-[dialog-content]/dialog:pb-2',
        props.className
      )}
      data-dialog-header
    />
  )
}
DialogHeader.displayName = 'DialogHeader'

/* -------------------------------------------------------------------------------------------------
 * Dialog title
 * -----------------------------------------------------------------------------------------------*/

export interface DialogTitleProps extends Omit<ComponentProps<typeof Heading>, 'level' | 'slot'> {}

/** A {@link Heading} in the `title` slot, labelling the dialog. */
export function DialogTitle(props: DialogTitleProps) {
  return (
    <Heading
      {...props}
      className={twMerge('mb-0 truncate text-base', props.className)}
      level={3}
      slot='title'
    />
  )
}
DialogTitle.displayName = 'DialogTitle'

/* -------------------------------------------------------------------------------------------------
 * Dialog trigger
 * -----------------------------------------------------------------------------------------------*/

export interface DialogTriggerProps extends RACDialogTriggerProps {}

/** DialogTrigger opens a dialog when the user presses its trigger element. */
export function DialogTrigger(props: DialogTriggerProps) {
  return <RACDialogTrigger {...props} />
}
DialogTrigger.displayName = 'DialogTrigger'

/* -------------------------------------------------------------------------------------------------
 * Dialog modal
 * -----------------------------------------------------------------------------------------------*/

export interface DialogModalProps extends RACModalOverlayProps {}

/** DialogModal renders the modal container for Dialog. */
export function DialogModal({ isDismissable = true, ...props }: DialogModalProps) {
  return (
    <RACModal
      {...props}
      className={composeRenderProps(props.className, (className) => modalStyles({ className }))}
      isDismissable={isDismissable}
    />
  )
}
DialogModal.displayName = 'DialogModal'

const modalStyles = tv({
  base: [
    'group/modal relative flex items-center justify-center forced-colors:bg-[Canvas]',
    'h-dvh w-dvw md:h-auto md:max-h-[75dvh] md:w-auto',
    // transition
    'ease-out-expo transition-[opacity,translate,scale,transform,filter] duration-1000',
    'md:entering:translate-y-2 md:entering:scale-98 md:entering:blur-[4px]',
    'md:exiting:translate-y-2 md:exiting:scale-98 md:exiting:blur-[4px]',
    'exiting:pointer-events-none', // keeps content behind interactive during exit
  ],
})

/* -------------------------------------------------------------------------------------------------
 * Dialog modal overlay
 * -----------------------------------------------------------------------------------------------*/

export interface DialogModalOverlayProps extends RACModalOverlayProps {}

/** Renders the backdrop. It sits behind {@link DialogModal}. */
export function DialogModalOverlay({ isDismissable = true, ...props }: DialogModalOverlayProps) {
  return (
    <RACModalOverlay
      {...props}
      className={composeRenderProps(props.className, (className) => modalOverlayStyles({ className }))}
      isDismissable={isDismissable}
    />
  )
}
DialogModalOverlay.displayName = 'DialogModalOverlay'

const modalOverlayStyles = tv({
  base: [
    'fixed inset-0 z-50 flex h-dvh w-dvw items-center justify-center text-center',
    'bg-black-a4',
    // transition
    'ease-out-expo transition-colors duration-750',
    'entering:bg-transparent',
    'exiting:bg-transparent',
    'exiting:pointer-events-none', // keeps content behind interactive during exit
  ],
})
