import type { ReactNode } from 'react'
import type {
  Key as RACKey,
  TreeItemProps as RACTreeItemProps,
  TreeItemRenderProps as RACTreeItemRenderProps,
  TreeProps as RACTreeProps,
} from 'react-aria-components'

import { LucideChevronRight, LucideGripVertical } from 'lucide-react'
import {
  composeRenderProps,
  Button as RACButton,
  Tree as RACTree,
  TreeItem as RACTreeItem,
  TreeItemContent as RACTreeItemContent,
} from 'react-aria-components'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

import { Checkbox } from './checkbox'
import { collectionRowButtonStyles, collectionRowStyles } from './styles/collection-row'

/** One column of guide line: what crosses it beside a given row. */
type Rail = 'blank' | 'elbow' | 'pipe' | 'tee'

/* A rail spans its row and the padding and gap around it, so lines join up. */
const railStyles = tv({
  // Half a chevron in, so the line drops from the parent's chevron center.
  base: 'border-default pointer-events-none absolute left-2',
  variants: {
    kind: {
      // The last child's branch: down from the line above, rounding into the row.
      elbow: '-top-1.5 right-0.5 bottom-1/2 rounded-bl-md border-b border-l',
      // An ancestor with more siblings below: the line runs straight past.
      pipe: '-top-1.5 -bottom-1 border-l',
      // A child with siblings below: the line runs on; the branch curves off it.
      tee: '-top-1.5 -bottom-1 border-l',
    },
  },
})

export interface TreeProps<T extends object = object> extends RACTreeProps<T> {
  /** Which side of the rows the expand chevron sits on. */
  expandIconPosition?: 'left' | 'right'
}

/** Nested rows a user can expand, collapse, and select. */
export function Tree<T extends object>({ className, expandIconPosition = 'left', ...props }: TreeProps<T>) {
  return (
    <RACTree
      {...props}
      {...{ 'data-expand-icon-position': expandIconPosition }}
      className={composeRenderProps(className, (className) => twMerge('flex flex-col gap-0.5 outline-0', className))}
    />
  )
}
Tree.displayName = 'Tree'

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
      className={composeRenderProps(className, (className) => twMerge(collectionRowStyles(), className))}
    >
      <RACTreeItemContent>
        {({ allowsDragging, hasChildItems, id, selectionBehavior, selectionMode, state }) => (
          // No gap between rails, so each level indents by one column.
          <div className='flex min-w-0 flex-1'>
            {railsFor(state.collection, id).map((rail, index) => (
              <TreeItemRail
                // A row's rails never reorder, so their position is their identity.
                key={index}
                rail={rail}
              />
            ))}

            <div className='flex min-w-0 flex-1 items-center gap-2'>
              {allowsDragging === true ? (
                <RACButton
                  className={collectionRowButtonStyles()}
                  slot='drag'
                >
                  <LucideGripVertical aria-hidden />
                </RACButton>
              ) : null}

              {hasChildItems ? (
                <TreeItemChevron className='in-data-[expand-icon-position=right]:hidden' />
              ) : (
                <span
                  aria-hidden
                  className='size-4 shrink-0 in-data-[expand-icon-position=right]:hidden'
                />
              )}

              {selectionBehavior === 'toggle' && selectionMode !== 'none' ? <Checkbox slot='selection' /> : null}

              <span className='flex-1 truncate'>{title}</span>

              {hasChildItems ? <TreeItemChevron className='in-data-[expand-icon-position=left]:hidden' /> : null}
            </div>
          </div>
        )}
      </RACTreeItemContent>

      {children}
    </RACTreeItem>
  )
}
TreeItem.displayName = 'TreeItem'

/* Both positions render one of these; the Tree's data attribute picks a side. */
function TreeItemChevron({ className }: { className?: string }) {
  return (
    <RACButton
      className={twMerge(collectionRowButtonStyles(), className)}
      slot='chevron'
    >
      <LucideChevronRight
        aria-hidden
        className='group-expanded/row:rotate-90 transition-transform ease-out'
      />
    </RACButton>
  )
}
TreeItemChevron.displayName = 'TreeItemChevron'

/** Whether a row is the last of its parent's children. */
function isLastChild(collection: RACTreeItemRenderProps['state']['collection'], key: RACKey): boolean {
  const next = collection.getItem(key)?.nextKey

  return next == null || collection.getItem(next)?.type !== 'item'
}

/** A row's guide columns, outermost first: ancestors' lines, then its branch. */
function railsFor(collection: RACTreeItemRenderProps['state']['collection'], key: RACKey): Rail[] {
  const rails: Rail[] = []
  let node = collection.getItem(key)

  while (node?.parentKey != null) {
    const isLast = isLastChild(collection, node.key)
    if (rails.length === 0) {
      rails.unshift(isLast ? 'elbow' : 'tee')
    } else {
      rails.unshift(isLast ? 'blank' : 'pipe')
    }
    node = collection.getItem(node.parentKey)
  }

  return rails
}

/** One guide column: the 1.25rem indent for a level. */
function TreeItemRail({ rail }: { rail: Rail }) {
  return (
    <span
      aria-hidden
      className='relative w-5 shrink-0 self-stretch'
      data-rail={rail}
    >
      {rail === 'blank' ? null : <span className={railStyles({ kind: rail })} />}
      {rail === 'tee' ? (
        <span className='border-default pointer-events-none absolute right-0.5 bottom-1/2 left-2 h-1.5 rounded-bl-md border-b border-l' />
      ) : null}
    </span>
  )
}
TreeItemRail.displayName = 'TreeItemRail'
