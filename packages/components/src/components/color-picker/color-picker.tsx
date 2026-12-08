import type { ForwardedRef } from 'react'
import type { ColorPickerProps as RACColorPickerProps } from 'react-aria-components'

import { composeRenderProps, ColorPicker as RACColorPicker } from 'react-aria-components'
import { twMerge } from 'tailwind-merge'

export interface ColorPickerProps extends RACColorPickerProps {
  /** Classes for the element the children sit in. */
  className?: string

  ref?: ForwardedRef<HTMLDivElement>
}

/** Holds every color control inside it on one color. Compose the controls yourself. */
export function ColorPicker({ children, className, ref, ...props }: ColorPickerProps) {
  return (
    <RACColorPicker {...props}>
      {composeRenderProps(children, (children) => (
        <div
          className={twMerge('flex w-fit flex-col gap-3', className)}
          ref={ref}
        >
          {children}
        </div>
      ))}
    </RACColorPicker>
  )
}
ColorPicker.displayName = 'ColorPicker'
