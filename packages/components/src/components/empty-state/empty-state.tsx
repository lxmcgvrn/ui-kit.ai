import type { ForwardedRef, ReactNode } from 'react'

import { IconInfoCircle } from '@tabler/icons-react'
import { tv, twMerge } from 'tailwind-variants'

import type { ActionNodes } from '../../types/action-nodes'
import type { SlotNode } from '../../types/slotted-node'

import { renderSlot } from '../../types/slotted-node'
import { Heading } from '../heading/heading'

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
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLDivElement>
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
    icon = <IconInfoCircle />,
    ref,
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
            ref={ref}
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
                    {actions[0]}
                    {actions[1]}
                </div>
            ) : null}
        </div>
    )
}
EmptyState.displayName = 'EmptyState'

const actionsStyle = tv({
    base: 'mx-auto',
    variants: {
        actions: {
            1: '',
            2: 'grid grid-cols-2 gap-2',
        },
    },
})
