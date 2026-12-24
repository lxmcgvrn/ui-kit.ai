import type { ForwardedRef } from 'react'

import { IconInfoCircle } from '@tabler/icons-react'
import { tv, twMerge } from 'tailwind-variants'

import type { ActionNodes } from '../../types/action-nodes'
import type { Intent } from '../../types/intent'

import { renderActionNodes } from '../../types/action-nodes'
import { renderSlot } from '../../types/slotted-node'

export interface AlertProps {
    /**
     * Up to two actions, such as buttons, shown at the end of the alert.
     */
    actions?: ActionNodes
    /**
     * The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element.
     */
    className?: string
    /**
     * The icon shown before the text.
     */
    icon?: React.JSX.Element
    /**
     * The [intent](https://ui-kit.ai/docs/getting-started/theme#intent-api) to express, which restyles the element in its semantic color.
     */
    intent?: Intent
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLDivElement>
    /**
     * The message.
     */
    text: string
}

/**
 * {@linkcode Alert} shows a brief message, with an icon and any actions, which screen readers announce.
 */
export function Alert({
    actions,
    className,
    icon = <IconInfoCircle />,
    intent,
    text,
    ...props
}: AlertProps) {
    return (
        <div
            {...props}
            className={twMerge(alertStyles(), className, intent)}
        >
            {renderSlot(icon, {
                'aria-hidden': true,
                className: 'svg-lh',
                role: 'img',
            })}
            <div>
                {/*
                 * Note: A heading element should *not* be used here,
                 * as it may appear on page before the H1, breaking
                 * the semantic flow of headings on the page and
                 * messing with a11y and SEO.
                 */}
                <span
                    className={titleStyles()}
                    role='alert'
                >
                    {text}
                </span>
            </div>
            {renderActionNodes({
                actions,
                className: 'ml-auto',
            })}
        </div>
    )
}
Alert.displayName = 'Alert'

const alertStyles = tv({
    base: [
        'w-full',
        'rounded-lg',
        'shadow-xs',
        'border-lo-contrast border',
        'bg-tint-hi-contrast',
        'text-lo-contrast',
        'p-2 pl-3',
        'flex items-center gap-3',
        'text-sm',
    ],
})

const titleStyles = tv({
    base: 'block font-medium',
})
