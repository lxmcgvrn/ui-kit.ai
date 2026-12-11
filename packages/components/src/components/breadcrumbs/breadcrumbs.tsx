import type {
  BreadcrumbProps as RACBreadcrumbProps,
  BreadcrumbsProps as RACBreadcrumbsProps,
  LinkProps as RACLinkProps,
} from 'react-aria-components'

import { LucideChevronRight } from 'lucide-react'
import { composeRenderProps, Breadcrumb as RACBreadcrumb, Breadcrumbs as RACBreadcrumbs, Link as RACLink } from 'react-aria-components'
import { twMerge } from 'tailwind-merge'

/* -------------------------------------------------------------------------------------------------
 * Breadcrumbs
 * -----------------------------------------------------------------------------------------------*/

export interface BreadcrumbsProps<T extends object = object> extends RACBreadcrumbsProps<T> {}

/** A hierarchy of links to the current page or resource. */
export function Breadcrumbs<T extends object>({ className, ...props }: BreadcrumbsProps<T>) {
  return (
    <RACBreadcrumbs
      {...props}
      className={twMerge('flex gap-2', className)}
    />
  )
}
Breadcrumbs.displayName = 'Breadcrumbs'

/* -------------------------------------------------------------------------------------------------
 * Breadcrumb
 * -----------------------------------------------------------------------------------------------*/

export type BreadcrumbProps = Omit<RACLinkProps, 'className'> & RACBreadcrumbProps

/** One link in {@link Breadcrumbs}; leave `href` off the current page. */
export function Breadcrumb({ className, id, ...props }: BreadcrumbProps) {
  return (
    <RACBreadcrumb
      className={composeRenderProps(className, (className) => twMerge('flex items-center gap-2', className))}
      id={id}
    >
      <RACLink
        {...props}
        className={props.href != null ? 'text-lo-contrast hover:text-hi-contrast underline decoration-dotted' : 'text-placeholder'}
      />
      {props.href != null && <LucideChevronRight className='text-hi-contrast size-4' />}
    </RACBreadcrumb>
  )
}
Breadcrumb.displayName = 'Breadcrumb'
