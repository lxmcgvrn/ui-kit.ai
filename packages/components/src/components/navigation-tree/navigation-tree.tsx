import type { CSSProperties, ReactNode } from 'react'
import type {
  NavigationTreeItemProps as RACNavigationTreeItemProps,
  NavigationTreeItemRenderProps as RACNavigationTreeItemRenderProps,
  NavigationTreeProps as RACNavigationTreeProps,
} from 'react-aria-components'

import { LucideChevronDown } from 'lucide-react'
import {
  composeRenderProps,
  Button as RACButton,
  Link as RACLink,
  NavigationTree as RACNavigationTree,
  NavigationTreeItem as RACNavigationTreeItem,
  NavigationTreeItemContent as RACNavigationTreeItemContent,
} from 'react-aria-components'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

import { collectionRowButtonStyles } from '../../styles/collection-row'

/* -------------------------------------------------------------------------------------------------
 * Navigation tree
 * -----------------------------------------------------------------------------------------------*/

export interface NavigationTreeProps<T extends object = object> extends RACNavigationTreeProps<T> {}

/**
 * Nested links for a sidebar, with the current page marked.
 * @remarks Set `selectedRoute` to the current path, to mark the matching `href`.
 */
export function NavigationTree<T extends object>({ className, ...props }: NavigationTreeProps<T>) {
  return (
    <RACNavigationTree
      {...props}
      className={composeRenderProps(className, (className) => twMerge('flex flex-col gap-px', className))}
    />
  )
}
NavigationTree.displayName = 'NavigationTree'

/* -------------------------------------------------------------------------------------------------
 * Navigation tree item
 * -----------------------------------------------------------------------------------------------*/

export interface NavigationTreeItemProps<T extends object = object> extends Omit<RACNavigationTreeItemProps<T>, 'children' | 'textValue'> {
  /** Nested `NavigationTreeItem`s, which fold under this one. */
  children?: ReactNode

  /** Decorative icon before the title. */
  icon?: ReactNode

  /** Trailing content, such as a count. Keep it static: the whole row is the link. */
  slotRight?: ReactNode

  /** Typeahead text. Defaults to `title` when that is a string. */
  textValue?: string

  title: ReactNode

  /** `category` labels a group in small type, and folds it without an indent. */
  variant?: 'category' | 'item'
}

/** One link in a {@link NavigationTree}. Nest items in it to fold them under it. */
export function NavigationTreeItem<T extends object>({
  children,
  className,
  icon,
  slotRight,
  style,
  textValue,
  title,
  variant = 'item',
  ...props
}: NavigationTreeItemProps<T>) {
  const hasLink = props.href != null

  return (
    <RACNavigationTreeItem
      {...props}
      className={composeRenderProps(className, (className) => navigationTreeItemStyles({ className, variant }))}
      data-variant={variant}
      style={composeRenderProps(style, (style, renderProps) => ({ ...getIndentStyle(renderProps), ...style }))}
      textValue={textValue ?? (typeof title === 'string' ? title : '')}
    >
      <RACNavigationTreeItemContent>
        {({ hasChildItems }) => (
          <>
            <RACLink className={navigationTreeLinkStyles()}>
              {icon != null && <span className='flex size-4 shrink-0 items-center justify-center [&_svg]:size-4'>{icon}</span>}
              <span className='truncate'>{title}</span>
              {/* Without a link of its own, the row folds, so the chevron sits by the title. */}
              {hasChildItems && !hasLink && <NavigationTreeChevron />}
              {slotRight != null && <span className='text-accent-11 ms-auto text-xs tabular-nums'>{slotRight}</span>}
            </RACLink>
            {hasChildItems && hasLink && (
              <RACButton
                className={twMerge(collectionRowButtonStyles(), 'me-1.5')}
                slot='chevron'
              >
                <NavigationTreeChevron />
              </RACButton>
            )}
          </>
        )}
      </RACNavigationTreeItemContent>
      {children}
    </RACNavigationTreeItem>
  )
}
NavigationTreeItem.displayName = 'NavigationTreeItem'

/** The row, which tints on hover and as the current page. */
const navigationTreeItemStyles = tv({
  base: [
    'group/nav-item flex h-7 items-center rounded-md -outline-offset-2',
    'text-accent-11 cursor-default font-medium forced-color-adjust-none select-none',
    'hover:bg-tint-1 pressed:bg-tint-2 disabled:text-neutral-10 transition-colors',
  ],
  variants: {
    variant: {
      // Folds a group of items under a small label, and parts it from the rows above.
      category: ['text-neutral-10 text-xs', 'not-first:mt-4'],
      item: [
        'text-sm',
        'data-current:bg-tint-2 data-current:text-accent-12',
        // A folded parent stands in for the current page it hides.
        'data-[current-ancestor]:not-expanded:text-accent-12',
      ],
    },
  },
})

/** Fills the row, so the whole row navigates or folds. Indents per level. */
const navigationTreeLinkStyles = tv({
  base: [
    'flex h-full min-w-0 flex-1 items-center gap-2',
    'ps-[calc(--spacing(2)+var(--navigation-tree-indent,0)*--spacing(6))] pe-2',
    'cursor-default outline-none',
  ],
})

function NavigationTreeChevron() {
  return (
    <LucideChevronDown
      aria-hidden
      className='text-neutral-10 ease-out-expo group-not-expanded/nav-item:-rotate-90 size-3.5 shrink-0 transition-transform duration-500'
    />
  )
}
NavigationTreeChevron.displayName = 'NavigationTreeChevron'

/** Indents a row per ancestor, except a category, whose items sit flush. */
function getIndentStyle({ id, state }: RACNavigationTreeItemRenderProps) {
  let indent = 0
  let node = state.collection.getItem(id)
  while (node?.parentKey != null) {
    const parent = state.collection.getItem(node.parentKey)
    // Each row passes `data-variant` to React Aria, which keeps it on the node.
    const parentProps = parent?.props as Record<string, unknown> | undefined
    if (parentProps?.['data-variant'] !== 'category') indent++
    node = parent
  }
  return { '--navigation-tree-indent': indent } as CSSProperties
}
