import type { ReactNode } from 'react'

import { tv, twMerge } from 'tailwind-variants'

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
 * Renders up to two actions, side by side.
 */
export function renderActionNodes({
    actions,
    className,
}: {
    actions: ActionNodes | undefined
    className?: string
}) {
    if (!Array.isArray(actions)) {
        return null
    }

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
            {actions[0]}
            {actions[1]}
        </div>
    )
}
