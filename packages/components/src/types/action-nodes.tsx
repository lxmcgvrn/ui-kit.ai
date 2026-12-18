import type { HTMLAttributes, ReactNode } from 'react'

import { cloneElement, isValidElement } from 'react'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

/**
 * Up to two actions, such as buttons.
 */
export type ActionNodes = [ReactNode, ReactNode?]

const actionsStyle = tv({
    base: '',
    variants: {
        actions: {
            1: '',
            2: 'flex gap-2',
        },
    },
})

/**
 * Renders up to two actions, with the given props merged into each.
 */
export function renderActionNodes({
    actions,
    className,
    props,
}: {
    actions: ActionNodes | undefined
    className?: string
    props: HTMLAttributes<HTMLElement>
}) {
    if (!Array.isArray(actions)) return null

    return (
        <div
            className={twMerge(
                actionsStyle({
                    actions: actions.length,
                }),
                'shrink-0',
                className
            )}
        >
            {actions.map((action) => {
                if (isValidElement(action)) {
                    return cloneElement(action, {
                        // @ts-expect-error - TODO: Fix action props types
                        ...action.props,
                        ...props,
                        className: twMerge(
                            // @ts-expect-error - TODO: Fix action props types
                            action.props.className,
                            props.className
                        ),
                    })
                }
                return action
            })}
        </div>
    )
}
