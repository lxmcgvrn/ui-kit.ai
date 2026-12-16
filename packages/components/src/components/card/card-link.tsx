'use client'

import type { ComponentProps } from 'react'

import { Link } from 'react-aria-components'
import { twMerge } from 'tailwind-merge'

/**
 * A Card is a container that groups and organizes content in a consistent manner.
 */
export function CardLink(props: ComponentProps<typeof Link>) {
    return (
        <Link
            {...props}
            className={(renderProps) =>
                twMerge(
                    'border-default bg-base-raised relative overflow-hidden rounded-lg border shadow-xs',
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
