'use client'

import type { ForwardedRef } from 'react'
import type {
    BreadcrumbProps as RACBreadcrumbProps,
    BreadcrumbsProps as RACBreadcrumbsProps,
} from 'react-aria-components'

import { IconChevronRight } from '@tabler/icons-react'
import {
    composeRenderProps,
    Breadcrumb as RACBreadcrumb,
    Breadcrumbs as RACBreadcrumbs,
} from 'react-aria-components'
import { twMerge } from 'tailwind-variants'

import { Link, type LinkProps } from '../link/link'

/* -----------------------------------------------------------------------------
 * Breadcrumbs
 * ---------------------------------------------------------------------------*/

export interface BreadcrumbsProps<T extends object> extends RACBreadcrumbsProps<T> {
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLOListElement>
}

/**
 * {@linkcode Breadcrumbs} show where the current page sits in an application, as a trail of links leading to it.
 *
 * @see https://react-aria.adobe.com/Breadcrumbs
 */
export function Breadcrumbs<T extends object>(props: BreadcrumbsProps<T>) {
    return (
        <RACBreadcrumbs
            {...props}
            className={twMerge('flex gap-2', props.className)}
        />
    )
}
Breadcrumbs.displayName = 'Breadcrumbs'

/* -----------------------------------------------------------------------------
 * Breadcrumb
 * ---------------------------------------------------------------------------*/

// The item takes its own `className`, `id`, `ref` and `style`, and the link takes the rest.
export interface BreadcrumbProps
    extends
        Omit<LinkProps, 'className' | 'id' | 'ref' | 'render' | 'style'>,
        Pick<RACBreadcrumbProps, 'className' | 'id' | 'style'> {
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLLIElement>
}

/**
 * {@linkcode Breadcrumb} is one link in a trail of {@linkcode Breadcrumbs}.
 */
export function Breadcrumb({ className, id, ref, style, ...props }: BreadcrumbProps) {
    return (
        <RACBreadcrumb
            className={composeRenderProps(className, (className) =>
                twMerge('flex items-center gap-2', className)
            )}
            id={id}
            ref={ref}
            style={style}
        >
            {({ isCurrent }) => (
                <>
                    <Link
                        {...props}
                        className={isCurrent ? 'text-placeholder no-underline' : undefined}
                    />
                    {!isCurrent && (
                        <IconChevronRight
                            aria-hidden
                            className='text-hi-contrast svg-lh'
                        />
                    )}
                </>
            )}
        </RACBreadcrumb>
    )
}
Breadcrumb.displayName = 'Breadcrumb'
