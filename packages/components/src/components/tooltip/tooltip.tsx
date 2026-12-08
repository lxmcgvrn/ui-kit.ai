import type { ForwardedRef, ReactNode } from 'react'
import type { TooltipProps as RACTooltipProps, TooltipTriggerComponentProps as RACTooltipTriggerProps } from 'react-aria-components'

import { LucideInfo } from 'lucide-react'
import { useRef } from 'react'
import {
  composeRenderProps,
  OverlayArrow as RACOverlayArrow,
  Tooltip as RACTooltip,
  TooltipTrigger as RACTooltipTrigger,
} from 'react-aria-components'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

import { Button, type ButtonProps } from '../button/button'
import { useTooltipHandoff } from './lib/use-tooltip-handoff'

/* -------------------------------------------------------------------------------------------------
 * Tooltip
 * -----------------------------------------------------------------------------------------------*/

export interface TooltipProps extends Omit<RACTooltipProps, 'children'> {
  children: ReactNode
}

/** A tooltip displays a description of an element on hover or focus. */
export function Tooltip({ children, ...props }: TooltipProps) {
  const tooltipRef = useRef<HTMLDivElement>(null)
  useTooltipHandoff(tooltipRef)

  return (
    <RACTooltip
      {...props}
      className={composeRenderProps(props.className, (className) => tooltipStyles({ className }))}
      offset={10}
      ref={tooltipRef}
    >
      <RACOverlayArrow>
        <svg
          className='group-placement-left:-rotate-90 group-placement-right:rotate-90 group-placement-bottom:rotate-180 fill-neutral-12
            forced-colors:fill-[Canvas] forced-colors:stroke-[ButtonBorder]'
          height={8}
          viewBox='0 0 8 8'
          width={8}
        >
          <path d='M0 0 L4 4 L8 0' />
        </svg>
      </RACOverlayArrow>

      <span className={tooltipTextStyles()}>{children}</span>
    </RACTooltip>
  )
}
Tooltip.displayName = 'Tooltip'

const tooltipStyles = tv({
  base: [
    'group inline-flex items-center gap-1 rounded-sm px-2 py-1 text-sm drop-shadow-sm',
    'bg-neutral-12 text-neutral-1',
    // baseline for transitions
    'translate-0 blur-[0px] [--origin-x:0px] [--origin-y:0px]', // note: a base blur lets the filter animate beside the drop shadow
    // placement
    'placement-top:[--origin-y:--spacing(1)] placement-bottom:[--origin-y:--spacing(-1)]',
    'placement-left:[--origin-x:--spacing(1)] placement-right:[--origin-x:--spacing(-1)]',
    // transition
    'ease-out-expo transition-[opacity,filter,translate,transform] duration-500 will-change-transform',
    'data-handoff:duration-200',
    // note: a hand-off slides along one axis, so it drops the placement offset
    `entering:opacity-0 entering:blur-[1px] entering:translate-y-(--origin-y) entering:translate-x-(--origin-x)
    entering:data-handoff:translate-x-(--handoff-x) entering:data-handoff:translate-y-(--handoff-y)`,
    // note: a changed end value cancels RAC's awaited exit, so the slide sets once
    `exiting:opacity-0 exiting:blur-[1px] exiting:translate-y-(--origin-y) exiting:translate-x-(--origin-x)
    exiting:data-slide-out:[transform:translate(calc(var(--exit-x)_-_var(--origin-x)),calc(var(--exit-y)_-_var(--origin-y)))]`,
    'exiting:pointer-events-none', // keeps content behind interactive during exit
  ],
})

const tooltipTextStyles = tv({
  base: [
    'inline-flex items-center gap-1',
    // transition: on a hand-off the text leans back a third of the slide
    'ease-out-expo transition-transform duration-500 group-data-handoff:duration-200',
    'group-entering:transition-none', // note: else it plays into the entering state and reverses
    `group-entering:group-data-handoff:translate-x-[calc(var(--handoff-x)*-1/3)]
    group-entering:group-data-handoff:translate-y-[calc(var(--handoff-y)*-1/3)]`,
    `group-exiting:group-data-slide-out:translate-x-[calc(var(--exit-x)*-1/3)]
    group-exiting:group-data-slide-out:translate-y-[calc(var(--exit-y)*-1/3)]`,
  ],
})

/* -------------------------------------------------------------------------------------------------
 * Tooltip info button
 * -----------------------------------------------------------------------------------------------*/

export interface TooltipInfoButtonProps extends Omit<ButtonProps, 'children' | 'isIcon' | 'variant'> {
  /** A ref forwarded to the underlying `&lt;button />` element. */
  ref?: ForwardedRef<HTMLButtonElement>
}

/** A button with an info icon that triggers a tooltip. */
export function TooltipInfoButton(props: TooltipInfoButtonProps) {
  return (
    <Button
      {...props}
      className={composeRenderProps(props.className, (className) => twMerge('size-6 px-0', className))}
      isIcon
      variant='tertiary'
    >
      <LucideInfo />
    </Button>
  )
}
TooltipInfoButton.displayName = 'TooltipInfoButton'

/* -------------------------------------------------------------------------------------------------
 * Tooltip trigger
 * -----------------------------------------------------------------------------------------------*/

export interface TooltipTriggerProps extends RACTooltipTriggerProps {
  /** Delay in milliseconds before the tooltip appears. Defaults to `0`. */
  delay?: number
}

/** A wrapper around an element that can receive focus that controls the tooltip. */
export function TooltipTrigger({ delay = 0, ...props }: TooltipTriggerProps) {
  return (
    <RACTooltipTrigger
      {...props}
      delay={delay}
    />
  )
}
TooltipTrigger.displayName = 'TooltipTrigger'
