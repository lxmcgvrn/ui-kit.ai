import type { ForwardedRef } from 'react'
import type { ButtonProps as RACButtonProps, LinkProps as RACLinkProps } from 'react-aria-components'

import { composeRenderProps, Button as RACButton, Link as RACLink } from 'react-aria-components'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

import { getIconSideProps, renderSlot, type SlotNode } from '../lib/types/slotted-node'
import { Loader } from '../loader/loader'

const buttonStyle = tv({
  base: [
    'rounded-lg',
    'border',
    'inline-flex shrink-0 items-center justify-center gap-1.5',
    'h-(--height-ui-element)',
    'text-center text-sm font-medium',
    'cursor-pointer',
    'transition-colors',
    'px-4 py-2',
    // Keeps an icon as far from the side as from the top and bottom.
    'data-icon-left:pl-2 data-icon-right:pr-2',
    '[&_svg]:shrink-0 [:where(&)_svg]:size-4',
    'disabled:cursor-not-allowed',
    'disabled:opacity-50',
  ],
  defaultVariants: {
    variant: 'primary',
  },
  variants: {
    isIcon: {
      true: 'aspect-square w-(--height-ui-element) px-2 [&_svg]:mx-auto',
    },
    variant: {
      primary: 'surface-primary',
      secondary: ['shadow-xs', 'border-field text-lo-contrast bg-transparent', 'hover:bg-tint', 'pressed:bg-tint'],
      tertiary: ['text-lo-contrast border-transparent bg-transparent', 'hover:bg-tint', 'pressed:bg-tint'],
    },
  },
})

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

type LinkButtonProps = ButtonCommonProps &
  RACLinkProps & {
    ref?: ForwardedRef<HTMLAnchorElement>
  }

const ButtonLoadingState = ({ children, isPending }: { children: React.ReactNode; isPending?: boolean }) =>
  isPending === true ? (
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
  ) : (
    children
  )
ButtonLoadingState.displayName = 'ButtonLoadingState'

export interface ButtonProps extends ButtonCommonProps, RACButtonProps {
  ref?: ForwardedRef<HTMLButtonElement>
}

/** Performs an action on click, tap, or keypress. */
export function Button({ intent, isIcon = false, isPending, ref, slotLeft, slotRight, variant = 'primary', ...props }: ButtonProps) {
  return (
    <RACButton
      {...props}
      className={composeRenderProps(props.className, (className, renderProps) =>
        twMerge(
          buttonStyle({
            ...renderProps,
            isIcon,
            variant,
          }),
          intent,
          className
        )
      )}
      {...getIconSideProps({ children: props.children, slotLeft, slotRight })}
      isPending={isPending}
      ref={ref}
    >
      {(renderProps) => (
        <ButtonLoadingState isPending={isPending}>
          {renderSlot(slotLeft, {
            'data-slot': 'slot-left',
          })}

          {typeof props.children === 'function' ? props.children(renderProps) : props.children}

          {renderSlot(slotRight, {
            'data-slot': 'slot-right',
          })}
        </ButtonLoadingState>
      )}
    </RACButton>
  )
}
Button.displayName = 'Button'

/** An anchor wearing the {@link Button} styling. */
export const LinkButton = ({ intent, isIcon, ref, slotLeft, slotRight, variant, ...props }: LinkButtonProps) => {
  return (
    <RACLink
      {...props}
      className={composeRenderProps(props.className, (className, renderProps) =>
        twMerge(
          buttonStyle({
            ...renderProps,
            isIcon,
            variant,
          }),
          intent,
          className
        )
      )}
      {...getIconSideProps({ children: props.children, slotLeft, slotRight })}
      ref={ref}
    >
      {(renderProps) => (
        <>
          {renderSlot(slotLeft, {
            'data-slot': 'slot-left',
          })}

          {typeof props.children === 'function' ? props.children(renderProps) : props.children}

          {renderSlot(slotRight, {
            'data-slot': 'slot-right',
          })}
        </>
      )}
    </RACLink>
  )
}
LinkButton.displayName = 'LinkButton'
