import type {
  BreadcrumbProps as RACBreadcrumbProps,
  BreadcrumbsProps as RACBreadcrumbsProps,
  LinkProps as RACLinkProps,
} from 'react-aria-components'

import { LucideChevronRight } from 'lucide-react'
import { composeRenderProps, Breadcrumb as RACBreadcrumb, Breadcrumbs as RACBreadcrumbs, Link as RACLink } from 'react-aria-components'
import { twMerge } from 'tailwind-merge'

export type BreadcrumbProps = Omit<RACLinkProps, 'className'> & RACBreadcrumbProps

/** A breadcrumb is a link that represents a single item in a breadcrumb hierarchy. */
export function Breadcrumb({ className, id, ...props }: BreadcrumbProps) {
  return (
    <RACBreadcrumb
      className={composeRenderProps(className, (className) => twMerge('flex items-center gap-2', className))}
      id={id}
    >
      <RACLink
        {...props}
        className={props.href != null ? 'text-accent-11 hover:text-accent-12 underline decoration-dotted' : 'text-neutral-10'}
      />
      {props.href != null && <LucideChevronRight className='text-accent-12 size-4' />}
    </RACBreadcrumb>
  )
}
Breadcrumb.displayName = 'Breadcrumb'

export interface BreadcrumbsProps<T extends object = object> extends RACBreadcrumbsProps<T> {}

/** A hierarchy of links to the current page or resource. */
export function Breadcrumbs<T extends object>(props: BreadcrumbsProps<T>) {
  return (
    <RACBreadcrumbs
      {...props}
      className={twMerge('flex gap-2', props.className)}
    />
  )
}
Breadcrumbs.displayName = 'Breadcrumbs'
