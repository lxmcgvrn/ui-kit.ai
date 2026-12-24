'use client'

import type { ComponentProps } from 'react'

import { Link as RACLink } from 'react-aria-components'
import { twMerge } from 'tailwind-variants'

export interface LinkProps extends ComponentProps<typeof RACLink> {}

/**
 * {@linkcode Link} takes a user to another page or resource, either within the application or on another site.
 *
 * @see https://react-aria.adobe.com/Link
 */
export function Link(props: LinkProps) {
    return (
        <RACLink
            {...props}
            className={(renderProps) =>
                twMerge(
                    `text-hi-contrast focus-ring rounded-sm decoration-(--theme-default-text-lo-contrast)
                    hover:underline`,
                    typeof props.className === 'function'
                        ? props.className(renderProps)
                        : props.className
                )
            }
        />
    )
}
Link.displayName = 'Link'
