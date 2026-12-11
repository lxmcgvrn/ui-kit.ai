import type { ForwardedRef, ReactNode } from 'react'
import type { MeterProps as RACMeterProps } from 'react-aria-components'

import { composeRenderProps, Meter as RACMeter } from 'react-aria-components'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

import { fillVariants, trackVariants } from '../../styles/track-variants'
import { Label } from '../label/label'

export interface MeterProps extends RACMeterProps {
  /** Colors the meter, to warn as its value passes a threshold. Neutral by default. */
  intent?: 'error' | 'success' | 'warning'

  /** Rendered above the track, opposite the formatted value. */
  label?: ReactNode

  ref?: ForwardedRef<HTMLDivElement>
}

/** Shows a measurement within a known range, such as disk or quota usage. */
export function Meter({ intent, label, ref, ...props }: MeterProps) {
  return (
    <RACMeter
      {...props}
      className={composeRenderProps(props.className, (className) => twMerge('flex w-full flex-col', className))}
      ref={ref}
    >
      {composeRenderProps(props.children, (children, renderProps) => (
        <>
          {label == null ? null : (
            <div className='flex items-baseline justify-between gap-2'>
              <Label className={textStyles({ intent })}>{label}</Label>
              <span className={textStyles({ className: 'mb-1 text-sm', intent })}>{renderProps.valueText}</span>
            </div>
          )}

          {children}

          <div className={trackVariants({ intent })}>
            <div
              className={fillVariants({ intent })}
              style={{ width: `${String(renderProps.percentage)}%` }}
            />
          </div>
        </>
      ))}
    </RACMeter>
  )
}
Meter.displayName = 'Meter'

/** The label and the value. */
const textStyles = tv({
  base: 'text-neutral-11',
  variants: {
    intent: {
      error: 'text-red-11',
      success: 'text-green-11',
      warning: 'text-yellow-11',
    },
  },
})
