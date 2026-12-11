import { type ComponentProps, type ForwardedRef, type ReactElement } from 'react'
import { composeRenderProps, Input as RACInput } from 'react-aria-components'
import { tv } from 'tailwind-variants'

import { fieldVariants } from '../../styles/field-variants'
import { AnimatedIconContainer } from '../animated-icon-container/animated-icon-container'

export interface InputProps extends ComponentProps<typeof RACInput> {
  /** A decorative icon rendered inside the start of the input. Swapping it animates. */
  icon?: ReactElement

  /** When `true`, Input renders without its border and background. */
  isBorderless?: boolean
  ref?: ForwardedRef<HTMLInputElement>
}

/** The input primitive used to compose field components. */
export const Input = ({ icon, isBorderless, ref, ...props }: InputProps) => {
  return (
    <div className='relative inline-flex w-full items-center'>
      {icon == null ? null : (
        <AnimatedIconContainer className='text-neutral-10 pointer-events-none absolute inset-y-0 left-0 w-(--height-ui-element) [:where(&)_svg]:size-4'>
          {icon}
        </AnimatedIconContainer>
      )}
      <RACInput
        {...props}
        className={composeRenderProps(props.className, (className, { isInvalid }) =>
          inputStyles({ className, hasIcon: icon != null, isBorderless, isInvalid })
        )}
        data-variant-borderless={isBorderless}
        ref={ref}
      />
    </div>
  )
}
Input.displayName = 'Input'

const inputStyles = tv({
  base: 'w-full px-3 text-start text-sm',
  extend: fieldVariants,
  variants: {
    hasIcon: {
      true: 'pl-(--height-ui-element)',
    },
  },
})
