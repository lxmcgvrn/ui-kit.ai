import type { ReactNode } from 'react'

import { InfoIcon } from 'lucide-react'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

import type { ActionNodes } from '../../types/action-nodes'
import type { SlotNode } from '../../types/slotted-node'

import { renderSlot } from '../../types/slotted-node'
import { Heading } from '../heading/heading'

const actionsStyle = tv({
    base: 'mx-auto',
    variants: {
        actions: {
            1: '',
            2: 'grid grid-cols-2 gap-2',
        },
    },
})

export interface EmptyStateProps {
    /**
     * Up to two actions, such as buttons, shown below the text.
     */
    actions?: ActionNodes
    /**
     * More detail, shown below the title.
     */
    body?: ReactNode
    /**
     * The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element.
     */
    className?: string
    /**
     * The icon shown above the title.
     */
    icon?: SlotNode
    /**
     * The heading, shown as an `h2`.
     */
    title: string
}

/**
 * {@linkcode EmptyState} stands in for missing data, such as a search with no results, and says what to do.
 */
export function EmptyState({
    actions,
    body,
    className,
    icon = <InfoIcon />,
    title,
}: EmptyStateProps) {
    return (
        <div
            className={twMerge(
                'text-center text-balance',
                'w-full',
                'p-6',
                'flex flex-col items-center justify-center',
                className
            )}
        >
            {renderSlot(icon, {
                'aria-hidden': true,
                className: 'text-lo-contrast mb-4 block size-8 [&>*]:stroke-[1.5]',
                role: 'img',
            })}

            <Heading
                className='text-hi-contrast mb-1 text-base'
                level={2}
            >
                {title}
            </Heading>
            {body != null ? <p className='mb-4 max-w-lg text-base text-balance'>{body}</p> : null}

            {actions && actions.length > 0 ? (
                <div
                    className={actionsStyle({
                        actions: actions.length,
                    })}
                >
                    {actions}
                </div>
            ) : null}
        </div>
    )
}
EmptyState.displayName = 'EmptyState'
