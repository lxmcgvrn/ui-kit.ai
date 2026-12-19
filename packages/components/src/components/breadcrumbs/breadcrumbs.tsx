'use client'

import type {
    BreadcrumbProps as RACBreadcrumbProps,
    BreadcrumbsProps as RACBreadcrumbsProps,
    LinkProps as RACLinkProps,
} from 'react-aria-components'

import { LucideChevronRight } from 'lucide-react'
import {
    composeRenderProps,
    Breadcrumb as RACBreadcrumb,
    Breadcrumbs as RACBreadcrumbs,
    Link as RACLink,
} from 'react-aria-components'
import { twMerge } from 'tailwind-variants'

export interface BreadcrumbsProps<T extends object> extends RACBreadcrumbsProps<T> {}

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

// Its children are the link's, and its style goes to both the item and the link.
export interface BreadcrumbProps
    extends
        Omit<RACLinkProps, 'className' | 'render' | 'style'>,
        Pick<RACBreadcrumbProps, 'className'> {
    /**
     * The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state.
     */
    style?: NonNullable<RACBreadcrumbProps['style'] & RACLinkProps['style']>
}

/**
 * {@linkcode Breadcrumb} is one link in a trail of {@linkcode Breadcrumbs}.
 */
export function Breadcrumb({ className, style, ...props }: BreadcrumbProps) {
    return (
        <RACBreadcrumb
            className={composeRenderProps(className, (className) =>
                twMerge(className, 'flex items-center gap-2')
            )}
            id={props.id}
            style={style}
        >
            <RACLink
                {...props}
                className={twMerge(
                    props.href != null
                        ? 'text-lo-contrast hover:text-hi-contrast underline decoration-dotted'
                        : 'text-placeholder'
                )}
                style={style}
            />
            {props.href != null && <LucideChevronRight className='text-hi-contrast size-3' />}
        </RACBreadcrumb>
    )
}
Breadcrumb.displayName = 'Breadcrumb'
