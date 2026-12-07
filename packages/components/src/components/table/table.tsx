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

import { LucideArrowDown, LucideArrowUp, LucideArrowUpDown, LucideGripVertical } from 'lucide-react'
import { createContext, useCallback, useContext, useEffect, useEffectEvent, useLayoutEffect, useMemo, useRef } from 'react'
import {
  composeRenderProps,
  Cell as RACCell,
  Collection as RACCollection,
  Column as RACColumn,
  ColumnResizer as RACColumnResizer,
  DropIndicator as RACDropIndicator,
  Group as RACGroup,
  ResizableTableContainer as RACResizableTableContainer,
  Row as RACRow,
  Table as RACTable,
  TableBody as RACTableBody,
  TableHeader as RACTableHeader,
  TableStateContext as RACTableStateContext,
  useTableOptions,
} from 'react-aria-components'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

import { AnimatedIconContainer } from '../animated-icon-container/animated-icon-container'
import { Button } from '../button/button'
import { Checkbox } from '../checkbox/checkbox'
import { useScrollAreaInset } from '../lib/hooks/use-scroll-area'
import { ScrollArea, type ScrollAreaProps } from '../scroll-area/scroll-area'
import { Skeleton } from '../skeleton/skeleton'

const columnWrapperStyles = tv({
  base: [
    'group/column relative',
    'border-default border-b',
    '[&:focus-within]:z-20 [&:hover]:z-20',
    'text-lo-contrast',
    'align-bottom',
    // The label and resizer take the pointer, not the whole header.
    'pointer-events-none',
  ],
})

const resizerStyles = tv({
  // A wide hit area, and a small edge bar that shows on header hover.
  base: [
    'pointer-events-auto absolute inset-y-0 end-0',
    'opacity-0 transition-opacity',
    'resizing:opacity-100 group-focus-within/column:opacity-100 group-hover/column:opacity-100',
    'flex w-3 items-center justify-end',
    'touch-none',
    'resizable-left:cursor-w-resize resizable-right:cursor-e-resize cursor-col-resize',
    'after:h-4 after:w-0.5 after:rounded-sm',
    'after:bg-(--theme-default-border-default) after:transition-colors',
    'hover:after:bg-primary focus-visible:after:bg-primary resizing:after:bg-primary',
  ],
})

const columnStyles = tv({
  base: [
    'text-sm',
    'text-start',
    // Wide at the table's edges, tight where columns meet.
    'p-2',
    'group-first/column:pl-6 group-last/column:pr-6',
    'group-data-[compact]/table:group-first/column:pl-0 group-data-[compact]/table:group-last/column:pr-0',
    'font-normal',
    'flex flex-1 items-center',
  ],
  variants: {
    alignment: {
      center: 'justify-center',
      end: 'justify-end',
      start: 'justify-start',
    },
  },
})

const columnLabelStyles = tv({
  base: [
    'pointer-events-auto inline-flex min-w-0 items-center gap-1',
    // Margin cancels padding, so the text stays put.
    '-mx-1 -my-0.5 rounded-md px-1 py-0.5',
    '-outline-offset-2',
  ],
  compoundVariants: [
    {
      // Icon first, so it sits in the column's empty side.
      alignment: 'end',
      className: '-ms-6 -me-1 flex-row-reverse',
      isSortable: true,
    },
  ],
  variants: {
    alignment: {
      center: '',
      end: '',
      start: '',
    },
    isSortable: {
      // -me-6 also cancels the icon and its gap.
      true: ['-me-6', 'cursor-pointer', 'data-hovered:text-hi-contrast data-hovered:bg-tint data-focus-visible:bg-tint transition-colors'],
    },
  },
})

const sortIconStyles = tv({
  // Sized while empty, so the label keeps its width.
  base: ['size-3 [&_svg]:size-3', 'forced-colors:text-[ButtonText]'],
})

const cellStyles = tv({
  base: [
    'text-sm',
    // Wide at the table's edges, tight where columns meet.
    'p-2',
    'first:pl-6 last:pr-6',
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
    // Lighter than selected, so the two read apart.
    'hover:bg-tint/50 hover:select-none',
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

const tableHeaderStyles = tv({
  variants: {
    isSticky: {
      // Paints its container's surface, so rows scroll under an opaque header.
      true: ['sticky top-0 z-10', 'bg-(--bg)'],
    },
  },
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

  /** Shows a resize handle on the column's trailing edge. */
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
          <div
            className={twMerge(
              columnStyles({ alignment }),
              typeof className === 'function' ? className({ ...renderProps, defaultClassName: '' }) : className
            )}
          >
            {/* The header's focus target, and with sorting, its hover and press target. */}
            <RACGroup
              className={columnLabelStyles({ alignment, isSortable: renderProps.allowsSorting })}
              role='presentation'
              tabIndex={-1}
            >
              {({ isFocusVisible, isHovered }) => (
                <>
                  <span className='truncate'>{composeRenderProps(children, (children) => children ?? textValue)(renderProps)}</span>
                  {renderProps.allowsSorting ? (
                    <ColumnSortControl
                      isRevealed={isHovered || isFocusVisible}
                      sortDirection={renderProps.sortDirection}
                    />
                  ) : null}
                </>
              )}
            </RACGroup>
          </div>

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
  const resizerRef = useRef<HTMLDivElement>(null)
  const isResizable = allowsResizing === true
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

const SORT_ICONS = {
  ascending: <LucideArrowUp aria-hidden />,
  descending: <LucideArrowDown aria-hidden />,
  unsorted: <LucideArrowUpDown aria-hidden />,
}

interface ColumnSortControlProps {
  /** Shows the icon while unsorted, as on hover and focus. */
  isRevealed: boolean
  sortDirection: RACSortDirection | undefined
}

function ColumnSortControl({ isRevealed, sortDirection }: ColumnSortControlProps) {
  return (
    <AnimatedIconContainer className={sortIconStyles()}>
      {sortDirection != null || isRevealed ? SORT_ICONS[sortDirection ?? 'unsorted'] : null}
    </AnimatedIconContainer>
  )
}
ColumnSortControl.displayName = 'ColumnSortControl'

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
          className='cursor-grab px-2 first:pl-2'
        >
          {/* React Aria turns off pointer events on the button, so the row drives its styles. */}
          <Button
            className='text-lo-contrast/50 group-[:hover]/row:text-lo-contrast size-6 px-0'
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
          className='px-2 first:pl-2'
        >
          <Checkbox slot='selection' />
        </Cell>
      )}
      <RACCollection items={columns}>{children}</RACCollection>
    </RACRow>
  )
}
Row.displayName = 'Row'

export interface TableProps extends RACTableProps, ResizeHandlers {
  /** Removes the table's outer horizontal padding. */
  isCompact?: boolean
}

type ResizeHandlers = Pick<RACResizableTableContainerProps, 'onResize' | 'onResizeEnd' | 'onResizeStart'>

/** Hands a table's resize handlers to the scroll area that measures its columns. */
const TableScrollAreaContext = createContext<((handlers: ResizeHandlers) => void) | null>(null)
TableScrollAreaContext.displayName = 'TableScrollAreaContext'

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
export function Table(props: TableProps) {
  const isInScrollArea = useContext(TableScrollAreaContext) != null

  if (isInScrollArea) return <TableInner {...props} />

  return (
    <TableScrollArea>
      <TableInner {...props} />
    </TableScrollArea>
  )
}

function renderDropIndicator(target: RACDropTarget) {
  return <TableDropIndicator target={target} />
}

Table.displayName = 'Table'

function TableInner({ className, dragAndDropHooks, isCompact, onResize, onResizeEnd, onResizeStart, ...props }: TableProps) {
  const setResizeHandlers = useContext(TableScrollAreaContext)
  const styledHooks = useMemo(
    () => dragAndDropHooks && { ...dragAndDropHooks, renderDropIndicator: dragAndDropHooks.renderDropIndicator ?? renderDropIndicator },
    [dragAndDropHooks]
  )

  useLayoutEffect(() => {
    setResizeHandlers?.({ onResize, onResizeEnd, onResizeStart })
  }, [setResizeHandlers, onResize, onResizeEnd, onResizeStart])

  // Cleared, so a table in a dialog opened from a row gets its own scroll area.
  return (
    <TableScrollAreaContext value={null}>
      <RACTable
        {...props}
        className={composeRenderProps(className, (className) => twMerge('group/table w-full border-separate border-spacing-0', className))}
        data-compact={isCompact}
        dragAndDropHooks={styledHooks}
      />
    </TableScrollAreaContext>
  )
}
TableInner.displayName = 'TableInner'

export interface TableScrollAreaProps extends ScrollAreaProps {}

/** The scroll area around a {@link Table}; wrap one to size or configure it. */
export function TableScrollArea({ children, className, orientation = 'both', ...props }: TableScrollAreaProps) {
  const resizeHandlers = useRef<ResizeHandlers>({})
  const setResizeHandlers = useCallback((handlers: ResizeHandlers) => {
    resizeHandlers.current = handlers
  }, [])

  const onResize: ResizeHandlers['onResize'] = (widths) => resizeHandlers.current.onResize?.(widths)
  const onResizeEnd: ResizeHandlers['onResizeEnd'] = (widths) => resizeHandlers.current.onResizeEnd?.(widths)
  const onResizeStart: ResizeHandlers['onResizeStart'] = (widths) => resizeHandlers.current.onResizeStart?.(widths)

  return (
    <RACResizableTableContainer
      className={twMerge('relative w-full', className)}
      onResize={onResize}
      onResizeEnd={onResizeEnd}
      onResizeStart={onResizeStart}
    >
      {/* React Aria sizes the columns from the nearest scrolling ancestor: this. */}
      <ScrollArea
        {...props}
        className='h-full max-h-[inherit]'
        orientation={orientation}
      >
        <TableScrollAreaContext value={setResizeHandlers}>{children}</TableScrollAreaContext>
      </ScrollArea>
    </RACResizableTableContainer>
  )
}
TableScrollArea.displayName = 'TableScrollArea'

export interface TableBodyProps<T extends object = object> extends RACTableBodyProps<T> {}

/** Holds the {@link Row}s; takes `renderEmptyState` for the empty case. */
export function TableBody<T extends object>(props: TableBodyProps<T>) {
  return <RACTableBody<T> {...props} />
}
TableBody.displayName = 'TableBody'

export interface TableHeaderProps<TColumn extends object = object> extends RACTableHeaderProps<TColumn> {
  /** Pins the header to the top of the table's scroll area. */
  isSticky?: boolean
}

/** Holds the {@link Column}s, adding drag and selection columns as needed. */
export function TableHeader<TColumn extends object>({ className, isSticky = false, ...props }: TableHeaderProps<TColumn>) {
  const { allowsDragging, selectionBehavior, selectionMode } = useTableOptions()
  const insetRef = useScrollAreaInset(isSticky)

  return (
    <RACTableHeader
      {...props}
      className={composeRenderProps(className, (className) => twMerge(tableHeaderStyles({ isSticky }), className))}
      ref={insetRef}
    >
      {allowsDragging && (
        <Column
          alignment='center'
          className='px-2 group-first/column:pl-2'
          id='drag'
          minWidth={32}
          textValue=''
          width={32}
        />
      )}

      {selectionBehavior === 'toggle' ? (
        <Column
          alignment='center'
          className='px-2 group-first/column:pl-2'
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
