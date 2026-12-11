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
        className={props.href != null ? 'text-neutral-11 hover:text-neutral-12 underline decoration-dotted' : 'text-neutral-10'}
      />
      {props.href != null && <LucideChevronRight className='text-neutral-12 size-4' />}
    </RACBreadcrumb>
  )
}
Breadcrumb.displayName = 'Breadcrumb'
