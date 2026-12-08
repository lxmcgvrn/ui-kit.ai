import type { ForwardedRef } from 'react'
import type { ToolbarProps as RACToolbarProps } from 'react-aria-components'

import { composeRenderProps, Toolbar as RACToolbar } from 'react-aria-components'
import { tv } from 'tailwind-variants'

export interface ToolbarProps extends RACToolbarProps {
  ref?: ForwardedRef<HTMLDivElement>
}

/** Groups related controls, moving focus between them with the arrow keys. */
export function Toolbar({ className, ...props }: ToolbarProps) {
  return (
    <RACToolbar
      {...props}
      className={composeRenderProps(className, (className) => toolbarStyles({ className }))}
    />
  )
}
Toolbar.displayName = 'Toolbar'

const toolbarStyles = tv({
  base: [
    'flex gap-1',
    'orientation-horizontal:items-center',
    'orientation-vertical:w-fit orientation-vertical:flex-col orientation-vertical:items-stretch',
  ],
})
