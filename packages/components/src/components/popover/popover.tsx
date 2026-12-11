import type { ReactNode } from 'react'
import type { DialogProps as RACDialogProps, PopoverProps as RACPopoverProps } from 'react-aria-components'

import {
  composeRenderProps,
  Dialog as RACDialog,
  OverlayArrow as RACOverlayArrow,
  Popover as RACPopover,
  PopoverContext as RACPopoverContext,
  useSlottedContext,
} from 'react-aria-components'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

/* -------------------------------------------------------------------------------------------------
 * Popover
 * -----------------------------------------------------------------------------------------------*/

export interface PopoverProps extends Omit<RACPopoverProps, 'children'> {
  children: ReactNode

  /** Points an arrow at the trigger. */
  showArrow?: boolean
}

/** A popover is an overlay element positioned relative to a trigger. */
export function Popover({ children, className, showArrow = false, ...props }: PopoverProps) {
  const isSubmenu = useSlottedContext(RACPopoverContext)?.trigger === 'SubmenuTrigger'

  return (
    <RACPopover
      offset={(showArrow ? 12 : 4) - (isSubmenu ? 6 : 0)}
      {...props}
      className={composeRenderProps(className, (className) => popoverStyles({ className }))}
    >
      {showArrow && (
        <RACOverlayArrow className='group'>
          <svg
            className='group-placement-left:-rotate-90 group-placement-right:rotate-90 group-placement-bottom:rotate-180 fill-surface-4 stroke-accent-a4 block
              stroke-1 forced-colors:fill-[Canvas] forced-colors:stroke-[ButtonBorder]'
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
    'bg-surface-4 text-accent-12 border-accent-a4 rounded-lg border shadow-lg forced-colors:bg-[Canvas]',
    // transform baseline for transitions
    'translate-0 [--origin-x:0] [--origin-y:0]',
    // placement
    'placement-top:[--origin-y:--spacing(1)] placement-bottom:[--origin-y:--spacing(-1)]',
    'placement-left:[--origin-x:--spacing(1)] placement-right:[--origin-x:--spacing(-1)]',
    // width, for a list under a field
    'data-[trigger=Select]:min-w-(--trigger-width)',
    'data-[trigger=ComboBox]:w-[calc(var(--trigger-width)+--spacing(1))]', // spans the field's end margin
    // transition
    'ease-out-expo transition-[opacity,translate,scale,transform,filter] duration-500 will-change-transform',
    'entering:opacity-0 entering:translate-y-(--origin-y) entering:translate-x-(--origin-x) entering:blur-[1px]',
    'exiting:opacity-0 exiting:translate-y-(--origin-y) exiting:translate-x-(--origin-x) exiting:blur-[1px]',
    'exiting:pointer-events-none', // keeps content behind interactive during exit
  ],
})

/* -------------------------------------------------------------------------------------------------
 * Popover dialog
 * -----------------------------------------------------------------------------------------------*/

export interface PopoverDialogProps extends RACDialogProps {}

/** Place inside a {@link Popover} to contain focus within the overlay. */
export function PopoverDialog(props: PopoverDialogProps) {
  return (
    <RACDialog
      {...props}
      className={twMerge('p-4 outline-0', props.className)}
    />
  )
}
PopoverDialog.displayName = 'PopoverDialog'
