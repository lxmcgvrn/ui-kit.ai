import type { ForwardedRef, ReactNode } from 'react'
import type { ButtonProps as RACButtonProps, LinkProps as RACLinkProps } from 'react-aria-components'

import { composeRenderProps, Button as RACButton, Link as RACLink } from 'react-aria-components'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

import { intentClass } from '../../lib/types/intent'
import { getIconSideProps, renderSlot, Slot, type SlotNode } from '../../lib/types/slotted-node'
import { Loader } from '../loader/loader'

/* -------------------------------------------------------------------------------------------------
 * Button
 * -----------------------------------------------------------------------------------------------*/

export interface ButtonProps extends ButtonCommonProps, RACButtonProps {
  ref?: ForwardedRef<HTMLButtonElement>
}

/** Performs an action on click, tap, or keypress. */
export function Button({ intent, isIcon, isPending, ref, slotLeft, slotRight, variant, ...props }: ButtonProps) {
  return (
    <RACButton
      {...props}
      className={composeRenderProps(props.className, (className) =>
        twMerge(buttonStyle({ isIcon, variant }), intentClass(intent), className)
      )}
      {...getIconSideProps({ children: props.children, slotLeft, slotRight })}
      isPending={isPending}
      ref={ref}
    >
      {composeRenderProps(props.children, (children) => (
        <ButtonLoadingState isPending={isPending}>
          {renderSlot(slotLeft, { 'data-slot': Slot.LEFT })}
          {children}
          {renderSlot(slotRight, { 'data-slot': Slot.RIGHT })}
        </ButtonLoadingState>
      ))}
    </RACButton>
  )
}
Button.displayName = 'Button'

interface ButtonCommonProps {
  /** `error` colors the button red, for a destructive action. */
  intent?: 'error'

  /** Square, fixed-size button for an icon. Pass `aria-label` when there is no text. */
  isIcon?: boolean

  /** Decorative node (e.g. an icon) rendered on the left. */
  slotLeft?: SlotNode

  /** Decorative node (e.g. an icon) rendered on the right. */
  slotRight?: SlotNode

  /** Visual emphasis, highest first: `primary`, `secondary`, `tertiary`. */
  variant?: 'primary' | 'secondary' | 'tertiary'
}

/** Keeps the button's width while a spinner stands in for its content. */
function ButtonLoadingState({ children, isPending }: { children: ReactNode; isPending?: boolean }) {
  if (isPending !== true) return children

  return (
    <div className='relative'>
      <div
        aria-hidden
        className='opacity-0'
      >
        {children}
      </div>
      <div className='absolute inset-0 flex items-center justify-center'>
        <Loader className='size-4' />
      </div>
    </div>
  )
}
ButtonLoadingState.displayName = 'ButtonLoadingState'

const buttonStyle = tv({
  base: [
    'inline-flex h-(--height-ui-element) shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-4 py-2',
    'text-center text-sm font-medium transition-colors',
    // Keeps an icon as far from the side as from the top and bottom.
    'data-icon-left:pl-2 data-icon-right:pr-2 [&_svg]:shrink-0 [:where(&)_svg]:size-4',
    'disabled:cursor-not-allowed disabled:opacity-50',
  ],
  defaultVariants: {
    variant: 'primary',
  },
  variants: {
    isIcon: {
      true: 'aspect-square w-(--height-ui-element) px-2 [&_svg]:mx-auto',
    },
    variant: {
      primary: 'solid',
      secondary: ['shadow-xs', 'border-accent-a5 text-accent-11 bg-accent-4', 'hover:bg-accent-5', 'pressed:bg-accent-5'],
      tertiary: ['text-accent-11 border-transparent bg-transparent', 'hover:bg-accent-4', 'pressed:bg-accent-5'],
    },
  },
})

/* -------------------------------------------------------------------------------------------------
 * Link button
 * -----------------------------------------------------------------------------------------------*/

/** An anchor wearing the {@link Button} styling. */
export function LinkButton({ intent, isIcon, ref, slotLeft, slotRight, variant, ...props }: LinkButtonProps) {
  return (
    <RACLink
      {...props}
      className={composeRenderProps(props.className, (className) =>
        twMerge(buttonStyle({ isIcon, variant }), intentClass(intent), className)
      )}
      {...getIconSideProps({ children: props.children, slotLeft, slotRight })}
      ref={ref}
    >
      {composeRenderProps(props.children, (children) => (
        <>
          {renderSlot(slotLeft, { 'data-slot': Slot.LEFT })}
          {children}
          {renderSlot(slotRight, { 'data-slot': Slot.RIGHT })}
        </>
      ))}
    </RACLink>
  )
}
LinkButton.displayName = 'LinkButton'

type LinkButtonProps = ButtonCommonProps &
  RACLinkProps & {
    ref?: ForwardedRef<HTMLAnchorElement>
  }
