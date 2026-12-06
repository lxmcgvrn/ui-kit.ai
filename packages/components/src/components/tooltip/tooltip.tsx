import type { TooltipProps as RACTooltipProps, TooltipTriggerComponentProps as RACTooltipTriggerProps } from 'react-aria-components'

import { LucideInfo } from 'lucide-react'
import { type ForwardedRef, useRef } from 'react'
import {
  composeRenderProps,
  OverlayArrow as RACOverlayArrow,
  Tooltip as RACTooltip,
  TooltipTrigger as RACTooltipTrigger,
} from 'react-aria-components'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

import { Button, type ButtonProps } from '../button/button'
import { useTooltipHandoff } from '../lib/hooks/use-tooltip-handoff'

export interface TooltipInfoButtonProps extends Omit<ButtonProps, 'children' | 'isIcon' | 'variant'> {
  /** A ref forwarded to the underlying `&lt;button />` element. */
  ref?: ForwardedRef<HTMLButtonElement>
}

export interface TooltipProps extends Omit<RACTooltipProps, 'children'> {
  children: React.ReactNode
}

export interface TooltipTriggerProps extends RACTooltipTriggerProps {
  /** Delay in milliseconds before the tooltip appears. Defaults to `0`. */
  delay?: number
}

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

const tooltipStyles = tv({
  base: [
    'inline-flex items-center gap-1',
    'px-2 py-1',
    'text-sm',
    'bg-[var(--theme-default-text-hi-contrast)] text-[var(--theme-default-bg-base-raised)]',
    'group rounded-sm drop-shadow-sm',
    // baseline for transitions
    'translate-x-0 translate-y-0 blur-[0px] [--origin-x:0px] [--origin-y:0px]', // note: a base blur lets the filter animate beside the drop shadow
    // placement
    'placement-top:[--origin-y:var(--spacing)]',
    'placement-right:[--origin-x:calc(var(--spacing)_*_-1)]',
    'placement-bottom:[--origin-y:calc(var(--spacing)_*_-1)]',
    'placement-left:[--origin-x:var(--spacing)]',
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

/** A tooltip displays a description of an element on hover or focus. */
export function Tooltip({ children, ...props }: TooltipProps) {
  const tooltipRef = useRef<HTMLDivElement>(null)
  useTooltipHandoff(tooltipRef)

  return (
    <RACTooltip
      {...props}
      className={composeRenderProps(props.className, (className, renderProps) =>
        tooltipStyles({
          ...renderProps,
          className,
        })
      )}
      offset={10}
      ref={tooltipRef}
    >
      <RACOverlayArrow>
        <svg
          className='group-placement-left:-rotate-90 group-placement-right:rotate-90 group-placement-bottom:rotate-180
            fill-[var(--theme-default-text-hi-contrast)] forced-colors:fill-[Canvas] forced-colors:stroke-[ButtonBorder]'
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

/** A button with an info icon that triggers a tooltip. */
export function TooltipInfoButton({ ref, ...props }: TooltipInfoButtonProps) {
  return (
    <Button
      {...props}
      className={composeRenderProps(props.className, (className) => twMerge('size-6 px-0', className))}
      isIcon
      ref={ref}
      variant='tertiary'
    >
      <LucideInfo />
    </Button>
  )
}
TooltipInfoButton.displayName = 'TooltipInfoButton'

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
