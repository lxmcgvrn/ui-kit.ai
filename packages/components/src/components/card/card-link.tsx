'use client'

import type { ComponentProps } from 'react'

import { Link as RACLink } from 'react-aria-components'
import { twMerge } from 'tailwind-variants'

import type { Card } from './card'

export interface CardLinkProps extends ComponentProps<typeof RACLink> {}

/**
 * {@linkcode CardLink} is a {@linkcode Card} that links to another page.
 */
export function CardLink(props: CardLinkProps) {
    return (
        <RACLink
            {...props}
            className={(renderProps) =>
                twMerge(
                    'border-default bg-base-raised focus-ring relative overflow-hidden rounded-lg border shadow-xs',
                    'transition-all',
                    'hover:border-field hover:shadow-md',
                    typeof props.className === 'function'
                        ? props.className(renderProps)
                        : props.className
                )
            }
        />
    )
}
CardLink.displayName = 'CardLink'
