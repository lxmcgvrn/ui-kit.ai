import type { ComponentProps } from 'react'

import { composeRenderProps } from 'react-aria-components'
import { twMerge } from 'tailwind-merge'

import { Button } from '../button/button'

export interface FieldButtonProps extends Omit<ComponentProps<typeof Button>, 'isIcon' | 'variant'> {
  /** Field buttons sit outside the tab order. Set `false` to give one a tab stop. */
  excludeFromTabOrder?: boolean
}

/** An icon button for use inside a `FieldGroup`. */
export function FieldButton({ excludeFromTabOrder = true, ...props }: FieldButtonProps) {
  return (
    <Button
      isIcon
      variant='tertiary'
      {...props}
      className={composeRenderProps(props.className, (className) =>
        twMerge(
          'size-6 px-0',
          'align-middle',
          'text-neutral-10',
          'group-invalid:hover:bg-red-4 group-invalid:pressed:bg-red-5',
          'last-of-type:mr-1 [&:not(:last-of-type)]:mr-px',
          className
        )
      )}
      excludeFromTabOrder={excludeFromTabOrder}
    />
  )
}
FieldButton.displayName = 'FieldButton'
