import { type ComponentProps, type ForwardedRef } from 'react'
import { composeRenderProps, TextArea as RACTextArea } from 'react-aria-components'
import { tv } from 'tailwind-variants'

import { fieldVariants } from '../../styles/field-variants'

export interface TextAreaProps extends ComponentProps<typeof RACTextArea> {
  /** When `true`, TextArea renders without its border and background. */
  isBorderless?: boolean
  ref?: ForwardedRef<HTMLTextAreaElement>
}

/** The multi-line input primitive used to compose field components. */
export const TextArea = ({ isBorderless, ref, ...props }: TextAreaProps) => {
  return (
    <div className='relative inline-flex w-full items-center'>
      <RACTextArea
        {...props}
        className={composeRenderProps(props.className, (className, { isInvalid }) =>
          textAreaStyles({ className, isBorderless, isInvalid })
        )}
        data-variant-borderless={isBorderless}
        ref={ref}
      />
    </div>
  )
}
TextArea.displayName = 'TextArea'

const textAreaStyles = tv({
  base: 'min-h-24 w-full resize-y px-3 py-1.5 text-start text-sm',
  extend: fieldVariants,
})
