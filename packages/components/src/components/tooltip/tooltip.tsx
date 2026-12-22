'use client'

import type {
    TooltipProps as RACTooltipProps,
    TooltipTriggerComponentProps as RACTooltipTriggerProps,
} from 'react-aria-components'

import { IconInfoCircle } from '@tabler/icons-react'
import { type ComponentProps, type ForwardedRef, type ReactNode } from 'react'
import {
    composeRenderProps,
    OverlayArrow as RACOverlayArrow,
    Tooltip as RACTooltip,
    TooltipTrigger as RACTooltipTrigger,
} from 'react-aria-components'
import { tv, twMerge } from 'tailwind-variants'

import { Button } from '../button/button'

/* -----------------------------------------------------------------------------
 * Tooltip
 * ---------------------------------------------------------------------------*/

export interface TooltipProps extends Omit<RACTooltipProps, 'children'> {
    /**
     * The tooltip's content.
     */
    children: React.ReactNode
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLDivElement>
}

/**
 * {@linkcode Tooltip} shows a short description of an element while a user hovers over it or has it focused.
 *
 * @see https://react-aria.adobe.com/Tooltip
 */
export function Tooltip({ children, ...props }: TooltipProps) {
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
        >
            <RACOverlayArrow>
                <svg
                    className='group-placement-left:-rotate-90 group-placement-right:rotate-90
                        group-placement-bottom:rotate-180 fill-(--theme-default-text-hi-contrast)
                        forced-colors:fill-[Canvas] forced-colors:stroke-[ButtonBorder]'
                    height={8}
                    viewBox='0 0 8 8'
                    width={8}
                >
                    <path d='M0 0 L4 4 L8 0' />
                </svg>
            </RACOverlayArrow>

            {children}
        </RACTooltip>
    )
}
Tooltip.displayName = 'Tooltip'

const tooltipStyles = tv({
    base: [
        [
            'inline-flex items-center gap-1',
            'px-2 py-1',
            'text-sm',
            'bg-(--theme-default-text-hi-contrast) text-(--theme-default-bg-base-raised)',
            'group rounded-sm drop-shadow-sm',
            // transition
            'transition-[opacity,translate] duration-200 ease-out will-change-transform',
            'translate-y-0',
            'translate-x-0',
            // transform origin
            '[--origin-x:0]',
            '[--origin-y:0]',
            // placement
            'placement-top:[--origin-y:var(--spacing)]',
            'placement-right:[--origin-x:--spacing(-1)]',
            'placement-bottom:[--origin-y:--spacing(-1)]',
            'placement-left:[--origin-x:var(--spacing)]',
            // entering
            'entering:opacity-0',
            'entering:translate-y-(--origin-y)',
            'entering:translate-x-(--origin-x)',
            // exiting
            'exiting:ease-in',
            'exiting:opacity-0',
            'exiting:translate-y-(--origin-y)',
            'exiting:translate-x-(--origin-x)',
            'exiting:pointer-events-none', // ensure content behind is immediately interactive
        ],
    ],
})

/* -----------------------------------------------------------------------------
 * TooltipInfoButton
 * ---------------------------------------------------------------------------*/

export interface TooltipInfoButtonProps extends Omit<
    ComponentProps<typeof Button>,
    'children' | 'isIcon' | 'variant'
> {
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLButtonElement>
}

/**
 * {@linkcode TooltipInfoButton} is an info icon button that shows a {@linkcode Tooltip}.
 */
export function TooltipInfoButton({ ref, ...props }: TooltipInfoButtonProps) {
    return (
        <Button
            aria-label='More information'
            slot={null} // Don't inherit default Button behavior from a field.
            {...props}
            className={(renderProps) =>
                twMerge(
                    'px-1 py-px',
                    typeof props.className === 'function'
                        ? props.className(renderProps)
                        : props.className
                )
            }
            isIcon
            ref={ref}
            variant='tertiary'
        >
            <IconInfoCircle aria-hidden />
        </Button>
    )
}
TooltipInfoButton.displayName = 'TooltipInfoButton'

/* -----------------------------------------------------------------------------
 * TooltipTrigger
 * ---------------------------------------------------------------------------*/

export interface TooltipTriggerProps extends RACTooltipTriggerProps {
    /**
     * The element that shows the tooltip, and the tooltip.
     */
    children: ReactNode
}

/**
 * {@linkcode TooltipTrigger} shows a {@linkcode Tooltip} while a user hovers over or focuses its trigger, and positions
 * it next to the trigger.
 */
export function TooltipTrigger({ delay = 0, ...props }: TooltipTriggerProps) {
    return (
        <RACTooltipTrigger
            {...props}
            delay={delay}
        />
    )
}
TooltipTrigger.displayName = 'TooltipTrigger'
