import { type ComponentProps, type ForwardedRef, type ReactElement } from 'react'
import { composeRenderProps, Input as RACInput } from 'react-aria-components'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

import { AnimatedIconContainer } from '../animated-icon-container/animated-icon-container'
import { fieldVariants } from '../lib/styles/field-variants'

const inputStyles = tv({
  base: ['px-3', 'text-sm', 'w-full', 'text-start align-middle'],
  extend: fieldVariants,
  variants: {
    hasIcon: {
      false: '',
      true: 'pl-(--height-ui-element)',
    },
  },
})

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
        <AnimatedIconContainer className='text-placeholder pointer-events-none absolute inset-y-0 left-0 w-(--height-ui-element) [:where(&)_svg]:size-4'>
          {icon}
        </AnimatedIconContainer>
      )}
      <RACInput
        {...props}
        className={composeRenderProps(props.className, (className, rp) =>
          twMerge(
            inputStyles({
              ...rp,
              hasIcon: icon != null,
              isBorderless,
            }),
            className
          )
        )}
        data-variant-borderless={isBorderless}
        ref={ref}
      />
    </div>
  )
}
Input.displayName = 'Input'
