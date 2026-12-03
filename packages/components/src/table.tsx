import type {
  CellProps as RACCellProps,
  ColumnProps as RACColumnProps,
  DropTarget as RACDropTarget,
  ResizableTableContainerProps as RACResizableTableContainerProps,
  RowProps as RACRowProps,
  SortDirection as RACSortDirection,
  TableBodyProps as RACTableBodyProps,
  TableHeaderProps as RACTableHeaderProps,
  TableProps as RACTableProps,
} from 'react-aria-components'

import { LucideArrowUp, LucideArrowUpDown, LucideGripVertical } from 'lucide-react'
import { useContext, useEffect, useEffectEvent, useMemo, useRef } from 'react'
import {
  composeRenderProps,
  Cell as RACCell,
  Collection as RACCollection,
  Column as RACColumn,
  ColumnResizer as RACColumnResizer,
  DropIndicator as RACDropIndicator,
  Group as RACGroup,
  Row as RACRow,
  Table as RACTable,
  TableBody as RACTableBody,
  TableColumnResizeStateContext as RACTableColumnResizeStateContext,
  ResizableTableContainer as RACTableContainer,
  TableHeader as RACTableHeader,
  TableStateContext as RACTableStateContext,
  useTableOptions,
} from 'react-aria-components'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

import { AnimatedIconContainer } from './animated-icon-container'
import { Button } from './button'
import { Checkbox } from './checkbox'
import { ScrollArea } from './scroll-area'
import { Skeleton } from './skeleton'

const columnWrapperStyles = tv({
  base: [
    'relative',
    'border-default border-b',
    '[&:focus-within]:z-20 [&:hover]:z-20',
    'text-lo-contrast hover:text-hi-contrast',
    'align-bottom',
    'cursor-default hover:cursor-pointer',
  ],
})

const resizerStyles = tv({
  // A wide hit area around a 1px line that shows on interaction.
  base: [
    'absolute inset-y-0 end-0 z-10',
    'w-2',
    'touch-none',
    'resizable-left:cursor-w-resize resizable-right:cursor-e-resize cursor-col-resize',
    'after:absolute after:inset-y-1 after:end-0 after:w-px',
    'after:bg-transparent after:transition-colors',
    'hover:after:bg-primary focus-visible:after:bg-primary resizing:after:bg-primary',
    'resizing:after:w-0.5',
  ],
})

const columnStyles = tv({
  base: [
    'text-sm',
    'text-start',
    'px-4 py-2',
    'group-data-[compact]/table:first:pl-0 group-data-[compact]/table:last:pr-0',
    'font-semibold',
    'flex flex-1 items-center gap-1',
    '-outline-offset-2',
  ],
  variants: {
    alignment: {
      center: 'justify-center',
      end: 'justify-end',
      start: 'justify-start',
    },
  },
})

const cellStyles = tv({
  base: [
    'text-sm',
    'px-4 py-2',
    'transition-colors',
    '-outline-offset-2',
    'group-data-[compact]/table:first:pl-0 group-data-[compact]/table:last:pr-0',
    // border styles
    'border-default border-b group-last/row:border-b-0',
  ],
  defaultVariants: {
    alignment: 'start',
  },
  variants: {
    alignment: {
      center: 'text-center',
      end: 'text-end',
      start: 'text-start',
    },
  },
})

const rowStyles = tv({
  base: [
    'group/row',
    'w-full',
    'relative -outline-offset-2',
    'text-hi-contrast disabled:text-placeholder',
    'transition-colors',
    // hover styles
    'hover:bg-tint hover:select-none',
    'hover:cursor-pointer hover:disabled:cursor-not-allowed',
    // pressed styles
    'pressed:bg-tint',
    // selected styles
    'selected:select-none',
    'selected:bg-tint',
    // drag styles
    'dragging:opacity-50',
  ],
})

const dropIndicatorStyles = tv({
  // The row takes no height; a line on its leading edge shows where the drop lands.
  base: [
    '[&>td]:relative',
    '[&>td]:after:absolute [&>td]:after:inset-x-0 [&>td]:after:top-0 [&>td]:after:z-10',
    '[&>td]:after:h-0.5 [&>td]:after:-translate-y-1/2 [&>td]:after:rounded-full',
    '[&>td]:after:bg-primary [&>td]:after:opacity-0',
    'drop-target:[&>td]:after:opacity-100',
  ],
})

const cellSkeletonStyles = tv({
  // The width cycles with the column so a loading table reads as data, not bars.
  base: [
    'max-w-[50%]',
    '[:nth-child(4n+1)>&]:w-[30%]',
    '[:nth-child(4n+2)>&]:w-[45%]',
    '[:nth-child(4n+3)>&]:w-[25%]',
    '[:nth-child(4n+4)>&]:w-[40%]',
  ],
  defaultVariants: {
    alignment: 'start',
  },
  variants: {
    alignment: {
      center: 'mx-auto',
      end: 'ml-auto',
      start: '',
    },
  },
})

export interface CellProps extends RACCellProps {
  /** Content alignment; should match the {@link Column} it belongs to. */
  alignment?: 'center' | 'end' | 'start'

  /** When `true`, Cell renders a {@link Skeleton} in place of its children. */
  showSkeleton?: boolean
}

/** One table cell; shows a {@link Skeleton} in place of loading data. */
export function Cell({ alignment, children, className, showSkeleton, ...props }: CellProps) {
  return (
    <RACCell
      {...props}
      className={(rp) => twMerge(cellStyles({ alignment }), typeof className === 'function' ? className(rp) : className)}
    >
      {showSkeleton === true ? (
        <Skeleton
          className={cellSkeletonStyles({
            alignment,
          })}
        />
      ) : (
        children
      )}
    </RACCell>
  )
}
Cell.displayName = 'Cell'

export interface ColumnProps extends RACColumnProps {
  /** Horizontal alignment of the column's content. */
  alignment?: 'center' | 'end' | 'start'

  /** Shows a resize handle; on by default inside a {@link ResizableTableContainer}. */
  allowsResizing?: boolean
}

/** A column header, with sort and resize controls when the table has them. */
export function Column({ alignment, allowsResizing, children, className, textValue, ...props }: ColumnProps) {
  return (
    <RACColumn
      {...props}
      className={columnWrapperStyles()}
      textValue={textValue}
    >
      {(renderProps) => (
        <div className='flex items-center'>
          <RACGroup
            className={() =>
              twMerge(
                columnStyles({ alignment }),
                typeof className === 'function' ? className({ ...renderProps, defaultClassName: '' }) : className
              )
            }
            role='presentation'
            tabIndex={-1}
          >
            <span className='inline-flex items-center truncate'>
              {composeRenderProps(children, (children) => children ?? textValue)(renderProps)}
            </span>

            {renderProps.allowsSorting ? <ColumnSortControl sortDirection={renderProps.sortDirection} /> : null}
          </RACGroup>

          <ColumnResizeHandle
            allowsResizing={allowsResizing}
            startResize={() => {
              renderProps.startResize()
            }}
          />
        </div>
      )}
    </RACColumn>
  )
}
Column.displayName = 'Column'

interface ColumnResizeHandleProps {
  allowsResizing: boolean | undefined
  startResize: () => void
}

/** The resize handle, plus Alt+Enter on the column header for keyboard users. */
function ColumnResizeHandle({ allowsResizing, startResize }: ColumnResizeHandleProps) {
  const layoutState = useContext(RACTableColumnResizeStateContext)
  const resizerRef = useRef<HTMLDivElement>(null)
  const isResizable = allowsResizing ?? layoutState != null
  const onStartResize = useEffectEvent(startResize)

  useEffect(() => {
    const header = resizerRef.current?.closest('th')
    if (!header) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (!event.altKey || event.key !== 'Enter') return
      if (event.target instanceof Node && resizerRef.current?.contains(event.target) === true) return
      // Stops the header's own Enter handling, which would sort the column.
      event.stopPropagation()
      event.preventDefault()
      onStartResize()
    }

    header.addEventListener('keydown', onKeyDown)
    return () => {
      header.removeEventListener('keydown', onKeyDown)
    }
  }, [isResizable])

  if (!isResizable) return null

  return (
    <RACColumnResizer
      className={resizerStyles()}
      ref={resizerRef}
    />
  )
}
ColumnResizeHandle.displayName = 'ColumnResizeHandle'

function ColumnSortControl({ sortDirection }: { sortDirection: RACSortDirection | undefined }) {
  return (
    <span
      className={twMerge(
        'flex items-center justify-center',
        'size-3',
        'transition-opacity',
        'forced-colors:text-[ButtonText]',
        sortDirection === 'descending' ? 'rotate-180' : null,
        !sortDirection ? 'opacity-50' : null
      )}
    >
      <AnimatedIconContainer>{sortDirection ? <LucideArrowUp aria-hidden /> : <LucideArrowUpDown aria-hidden />}</AnimatedIconContainer>
    </span>
  )
}
ColumnSortControl.displayName = 'ColumnSortControl'

/** The scroll container a {@link Table} needs before columns can resize. */
export function ResizableTableContainer({ children, onScroll, ...props }: RACResizableTableContainerProps) {
  return (
    <RACTableContainer
      {...props}
      className={twMerge('relative', 'w-full', props.className)}
    >
      {/* React Aria sizes the columns from the nearest scrolling ancestor: this. */}
      <ScrollArea
        className='h-full max-h-[inherit]'
        onScroll={onScroll}
        orientation='both'
      >
        {children}
      </ScrollArea>
    </RACTableContainer>
  )
}
ResizableTableContainer.displayName = 'ResizableTableContainer'

export interface RowProps<TColumn extends object = object> extends RACRowProps<TColumn> {}

/** A table row, prepending drag and selection cells when those are on. */
export function Row<TColumn extends object>({ children, className, columns, id, ...props }: RowProps<TColumn>) {
  const { allowsDragging, selectionBehavior } = useTableOptions()

  return (
    <RACRow
      id={id}
      {...props}
      className={(rp) => twMerge(rowStyles(), typeof className === 'function' ? className(rp) : className)}
    >
      {allowsDragging && (
        <Cell
          alignment='center'
          className='px-2'
        >
          <Button
            className='size-6 cursor-grab px-0'
            isIcon
            slot='drag'
            variant='tertiary'
          >
            <LucideGripVertical aria-hidden />
          </Button>
        </Cell>
      )}

      {selectionBehavior === 'toggle' && (
        <Cell
          alignment='center'
          className='px-2'
        >
          <Checkbox slot='selection' />
        </Cell>
      )}
      <RACCollection items={columns}>{children}</RACCollection>
    </RACRow>
  )
}
Row.displayName = 'Row'

export interface TableProps extends RACTableProps {
  /** Removes the table's outer horizontal padding. */
  isCompact?: boolean
}

/** Skips the indicator React Aria asks for after the body, which crashes. */
function TableDropIndicator({ target }: { target: RACDropTarget }) {
  const state = useContext(RACTableStateContext)

  if (target.type === 'item' && state?.collection.getItem(target.key)?.type !== 'item') return null

  return (
    <RACDropIndicator
      className={dropIndicatorStyles()}
      target={target}
    />
  )
}
TableDropIndicator.displayName = 'TableDropIndicator'

/** Rows and columns users can sort, select and reorder. */
export function Table({ className, dragAndDropHooks, isCompact, ...props }: TableProps) {
  const styledHooks = useMemo(
    () => dragAndDropHooks && { ...dragAndDropHooks, renderDropIndicator: dragAndDropHooks.renderDropIndicator ?? renderDropIndicator },
    [dragAndDropHooks]
  )

  return (
    <RACTable
      {...props}
      className={(rp) =>
        twMerge(
          'group/table w-full border-separate border-spacing-0 focus:outline-0',
          typeof className === 'function' ? className(rp) : className
        )
      }
      data-compact={isCompact}
      dragAndDropHooks={styledHooks}
    />
  )
}

function renderDropIndicator(target: RACDropTarget) {
  return <TableDropIndicator target={target} />
}

Table.displayName = 'Table'

export interface TableBodyProps<T extends object = object> extends RACTableBodyProps<T> {}

/** Holds the {@link Row}s; takes `renderEmptyState` for the empty case. */
export function TableBody<T extends object>(props: TableBodyProps<T>) {
  return <RACTableBody<T> {...props} />
}
TableBody.displayName = 'TableBody'

export interface TableHeaderProps<TColumn extends object = object> extends RACTableHeaderProps<TColumn> {}

/** Holds the {@link Column}s, adding drag and selection columns as needed. */
export function TableHeader<TColumn extends object>({ ...props }: TableHeaderProps<TColumn>) {
  const { allowsDragging, selectionBehavior, selectionMode } = useTableOptions()

  return (
    <RACTableHeader {...props}>
      {allowsDragging && (
        <Column
          alignment='center'
          allowsResizing={false}
          className='px-2'
          id='drag'
          textValue=''
          width={32}
        />
      )}

      {selectionBehavior === 'toggle' ? (
        <Column
          alignment='center'
          allowsResizing={false}
          id='selection'
          minWidth={32}
          width={32}
        >
          {selectionMode === 'multiple' ? <Checkbox slot='selection' /> : null}
        </Column>
      ) : null}

      <RACCollection items={props.columns}>{props.children}</RACCollection>
    </RACTableHeader>
  )
}
TableHeader.displayName = 'TableHeader'
