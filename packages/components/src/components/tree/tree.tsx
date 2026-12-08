import type { ReactNode } from 'react'
import type { TreeItemProps as RACTreeItemProps, TreeProps as RACTreeProps } from 'react-aria-components'

import { LucideChevronRight, LucideGripVertical } from 'lucide-react'
import {
  composeRenderProps,
  Button as RACButton,
  Tree as RACTree,
  TreeItem as RACTreeItem,
  TreeItemContent as RACTreeItemContent,
} from 'react-aria-components'
import { twMerge } from 'tailwind-merge'

import { collectionRowButtonStyles, collectionRowStyles } from '../../styles/collection-row'
import { Checkbox } from '../checkbox/checkbox'

/* -------------------------------------------------------------------------------------------------
 * Tree
 * -----------------------------------------------------------------------------------------------*/

export interface TreeProps<T extends object = object> extends RACTreeProps<T> {
  /** Which side of the rows the expand chevron sits on. */
  expandIconPosition?: 'left' | 'right'
}

/** Nested rows a user can expand, collapse, and select. */
export function Tree<T extends object>({ className, expandIconPosition = 'left', ...props }: TreeProps<T>) {
  return (
    <RACTree
      {...props}
      className={composeRenderProps(className, (className) => twMerge('flex flex-col gap-0.5', className))}
      data-expand-icon-position={expandIconPosition}
    />
  )
}
Tree.displayName = 'Tree'

/* -------------------------------------------------------------------------------------------------
 * Tree item
 * -----------------------------------------------------------------------------------------------*/

export interface TreeItemProps<T extends object = object> extends Omit<RACTreeItemProps<T>, 'children'> {
  /** Nested `TreeItem` elements; their presence is what grows the chevron. */
  children?: ReactNode

  /** The row's own content, rendered beside the chevron and the checkbox. */
  title: ReactNode
}

/** One row of a {@link Tree}; nest `TreeItem` elements inside it to go deeper. */
export function TreeItem<T extends object>({ children, className, title, ...props }: TreeItemProps<T>) {
  return (
    <RACTreeItem
      {...props}
      // Indents by level; React Aria counts levels from 1.
      className={composeRenderProps(className, (className) =>
        twMerge(collectionRowStyles(), 'ms-[--spacing((var(--tree-item-level)_-_1)_*_2)]', className)
      )}
    >
      <RACTreeItemContent>
        {({ allowsDragging, hasChildItems, selectionBehavior, selectionMode }) => (
          <div className='flex min-w-0 flex-1 items-center gap-2'>
            {allowsDragging === true && (
              <RACButton
                className={collectionRowButtonStyles()}
                slot='drag'
              >
                <LucideGripVertical aria-hidden />
              </RACButton>
            )}

            {hasChildItems ? (
              <TreeItemChevron className='in-data-[expand-icon-position=right]:hidden' />
            ) : (
              <span
                aria-hidden
                className='size-4 shrink-0 in-data-[expand-icon-position=right]:hidden'
              />
            )}

            {selectionBehavior === 'toggle' && selectionMode !== 'none' && <Checkbox slot='selection' />}

            <span className='flex-1 truncate'>{title}</span>

            {hasChildItems && <TreeItemChevron className='in-data-[expand-icon-position=left]:hidden' />}
          </div>
        )}
      </RACTreeItemContent>

      {children}
    </RACTreeItem>
  )
}
TreeItem.displayName = 'TreeItem'

/** Rendered at both ends; the tree's `data-expand-icon-position` hides one. */
function TreeItemChevron({ className }: { className?: string }) {
  return (
    <RACButton
      className={twMerge(collectionRowButtonStyles(), className)}
      slot='chevron'
    >
      <LucideChevronRight
        aria-hidden
        className='group-expanded/row:rotate-90 ease-out-expo transition-transform duration-500'
      />
    </RACButton>
  )
}
TreeItemChevron.displayName = 'TreeItemChevron'
