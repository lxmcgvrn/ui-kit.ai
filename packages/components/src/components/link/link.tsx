'use client'

import type { ComponentProps } from 'react'

import { Link as AriaLink } from 'react-aria-components'
import { twMerge } from 'tailwind-variants'

export interface LinkProps extends ComponentProps<typeof AriaLink> {}

/**
 * {@linkcode Link} takes a user to another page or resource, either within the application or on another site.
 *
 * @see https://react-aria.adobe.com/Link
 */
export function Link(props: LinkProps) {
    return (
        <AriaLink
            {...props}
            className={(renderProps) =>
                twMerge(
                    `text-lo-contrast hover:text-hi-contrast hover:decoration-none underline decoration-dotted
                    transition-colors hover:no-underline`,
                    typeof props.className === 'function'
                        ? props.className(renderProps)
                        : props.className
                )
            }
        />
    )
}
Link.displayName = 'Link'
