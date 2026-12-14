import type {
    CellProps as AriaCellProps,
    ColumnProps as AriaColumnProps,
    ResizableTableContainerProps as AriaResizableTableContainerProps,
    RowProps as AriaRowProps,
    TableBodyProps as AriaTableBodyProps,
    TableHeaderProps as AriaTableHeaderProps,
    TableProps as AriaTableProps,
    SortDirection,
} from 'react-aria-components'

import { ArrowUpDown as IconArrowsUpDown, ArrowUp as IconArrowUp } from 'lucide-react'
import { useCallback } from 'react'
import {
    Button as AriaButton,
    Cell as AriaCell,
    Column as AriaColumn,
    ColumnResizer as AriaColumnResizer,
    ResizableTableContainer as AriaResizableTableContainer,
    Row as AriaRow,
    Table as AriaTable,
    TableHeader as AriaTableHeader,
    Collection,
    Group,
    TableBody as RACTableBody,
    useTableOptions,
} from 'react-aria-components'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

import { useScrollAreaInset } from '../hooks/use-scroll-area'
import { CheckboxButton, CheckboxField } from './checkbox'
import { ScrollArea, type ScrollAreaProps } from './scroll-area'
import { Skeleton } from './skeleton'

const getRandomNumber = (min: number = 0, max: number = 100): number => {
    return Math.floor(min + Math.random() * (max - min + 1))
}

const columnWrapperStyles = tv({
    base: [
        'group/column relative',
        'border-default border-b',
        '[&:focus-within]:z-20 [&:hover]:z-20',
        'text-lo-contrast hover:text-hi-contrast',
        'align-bottom',
        'cursor-default hover:cursor-pointer',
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
    ],
})

const cellSkeletonStyles = tv({
    base: 'max-w-[50%]',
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

const resizerStyles = tv({
    base: [
        // A wide hit area around a small bar on the column's edge.
        'absolute inset-y-0 end-0 flex w-3 touch-none items-center justify-end',
        'resizable-left:cursor-w-resize resizable-right:cursor-e-resize cursor-col-resize',
        // React Aria marks hover on sortable columns only, so use native hover.
        'opacity-0 transition-opacity group-[:hover]/column:opacity-100',
        'resizing:opacity-100 focus-visible:opacity-100',
        'after:h-4 after:w-0.5 after:rounded-sm after:bg-(--theme-default-border-default)',
        'after:transition-colors',
        'hover:after:bg-primary focus-visible:after:bg-primary resizing:after:bg-primary',
    ],
})

export interface CellProps extends AriaCellProps {
    /** Content alignment; match the column it belongs to. */
    alignment?: 'center' | 'end' | 'start'
    /** Shows a skeleton in place of the children while data loads. */
    showSkeleton?: boolean
}

/**
 * A cell in a table row.
 */
export function Cell({ alignment, children, className, showSkeleton, ...props }: CellProps) {
    return (
        <AriaCell
            {...props}
            className={(rp) =>
                twMerge(
                    cellStyles({ alignment }),
                    typeof className === 'function' ? className(rp) : className
                )
            }
        >
            {showSkeleton === true ? (
                <Skeleton
                    className={cellSkeletonStyles({
                        alignment,
                    })}
                    style={{
                        width: `${getRandomNumber(20, 50)}%`,
                    }}
                />
            ) : (
                children
            )}
        </AriaCell>
    )
}
Cell.displayName = 'Cell'

export interface ColumnProps extends AriaColumnProps {
    /** Content alignment of the column header. */
    alignment?: 'center' | 'end' | 'start'
    /** Shows a resize handle on the column's trailing edge. */
    allowsResizing?: boolean
}

/**
 * A column header, with sort and resize controls when the table has them.
 * Resizing needs the table inside a `TableScrollArea`.
 */
export function Column({
    alignment,
    allowsResizing = false,
    children,
    className,
    textValue,
    ...props
}: ColumnProps) {
    return (
        <AriaColumn
            {...props}
            className={columnWrapperStyles()}
            textValue={textValue}
        >
            {(renderProps) => (
                <div className='flex items-center'>
                    <Group
                        className={() =>
                            twMerge(
                                columnStyles({ alignment }),
                                typeof className === 'function'
                                    ? className({ ...renderProps, defaultClassName: '' })
                                    : className
                            )
                        }
                        role='presentation'
                        tabIndex={-1}
                    >
                        <span className='inline-flex items-center truncate'>
                            {typeof children === 'function'
                                ? children(renderProps)
                                : (children ?? textValue)}
                        </span>

                        {renderProps.allowsSorting ? (
                            <ColumnSortControl sortDirection={renderProps.sortDirection} />
                        ) : null}
                    </Group>

                    {allowsResizing ? <AriaColumnResizer className={resizerStyles()} /> : null}
                </div>
            )}
        </AriaColumn>
    )
}
Column.displayName = 'Column'

function ColumnSortControl({ sortDirection }: { sortDirection: SortDirection | undefined }) {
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
            {sortDirection ? <IconArrowUp aria-hidden /> : <IconArrowsUpDown aria-hidden />}
        </span>
    )
}
ColumnSortControl.displayName = 'ColumnSortControl'

export interface TableScrollAreaProps
    extends Omit<ScrollAreaProps, 'onResize'>,
        Pick<AriaResizableTableContainerProps, 'onResize' | 'onResizeEnd' | 'onResizeStart'> {}

/**
 * Scrolls a table in both directions and lets its columns resize. Size it
 * with `className` or `style`; shims and scrollbar start below a sticky header.
 */
export function TableScrollArea({
    className,
    onResize,
    onResizeEnd,
    onResizeStart,
    orientation = 'both',
    style,
    ...props
}: TableScrollAreaProps) {
    return (
        <AriaResizableTableContainer
            className={twMerge('relative w-full', className)}
            onResize={onResize}
            onResizeEnd={onResizeEnd}
            onResizeStart={onResizeStart}
            style={style}
        >
            {/* React Aria sizes the columns from the nearest scrolling ancestor: this. */}
            <ScrollArea
                {...props}
                className='h-full max-h-[inherit]'
                orientation={orientation}
            />
        </AriaResizableTableContainer>
    )
}
TableScrollArea.displayName = 'TableScrollArea'

export type RowProps<TColumn extends object = object> = AriaRowProps<TColumn>

/**
 * A table row; adds drag and selection cells when the table has them.
 */
export function Row<TColumn extends object>({
    children,
    className,
    columns,
    id,
    ...props
}: RowProps<TColumn>) {
    const { allowsDragging, selectionBehavior } = useTableOptions()

    return (
        <AriaRow
            id={id}
            {...props}
            className={(rp) =>
                twMerge(rowStyles(), typeof className === 'function' ? className(rp) : className)
            }
        >
            {allowsDragging && (
                <Cell
                    alignment='center'
                    className='px-2'
                >
                    <AriaButton slot='drag'>≡</AriaButton>
                </Cell>
            )}

            {selectionBehavior === 'toggle' && (
                <Cell
                    alignment='center'
                    className='px-2'
                >
                    <CheckboxField slot='selection'>
                        <CheckboxButton />
                    </CheckboxField>
                </Cell>
            )}
            <Collection items={columns}>{children}</Collection>
        </AriaRow>
    )
}
Row.displayName = 'Row'

export interface TableProps extends AriaTableProps {
    /** Marks the table as loading, for assistive technology. */
    'aria-busy'?: boolean
    /** Removes the padding at the table's outer edges. */
    isCompact?: boolean
}

/**
 * A table displays data in rows and columns and enables a user to navigate its
 * contents via directional navigation keys, and optionally supports row
 * selection and sorting.
 */
export function Table({ 'aria-busy': isBusy, className, isCompact, ...props }: TableProps) {
    // React Aria drops `aria-busy`, so it goes on the element directly.
    const setBusy = useCallback(
        (table: HTMLElement | null) => {
            if (isBusy === true) table?.setAttribute('aria-busy', 'true')
            else table?.removeAttribute('aria-busy')
        },
        [isBusy]
    )

    return (
        <AriaTable
            {...props}
            className={(rp) =>
                twMerge(
                    'group/table w-full border-separate border-spacing-0 focus:outline-0',
                    typeof className === 'function' ? className(rp) : className
                )
            }
            data-compact={isCompact}
            ref={setBusy}
        />
    )
}
Table.displayName = 'Table'

export type TableBodyProps<T extends object = object> = AriaTableBodyProps<T>

/**
 * Holds the rows; pass `renderEmptyState` for when there are none.
 */
export function TableBody<T extends object>(props: TableBodyProps<T>) {
    return <RACTableBody<T> {...props} />
}
TableBody.displayName = 'TableBody'

export interface TableHeaderProps<TColumn extends object = object>
    extends AriaTableHeaderProps<TColumn> {
    /** Pins the header to the top of its `TableScrollArea`. */
    isSticky?: boolean
}

/**
 * Holds the columns; adds drag and selection columns when the table has them.
 */
export function TableHeader<TColumn extends object>({
    className,
    isSticky = false,
    ...props
}: TableHeaderProps<TColumn>) {
    const { allowsDragging, selectionBehavior, selectionMode } = useTableOptions()
    const insetRef = useScrollAreaInset(isSticky)

    return (
        <AriaTableHeader
            {...props}
            className={(rp) =>
                twMerge(
                    // Paints the scroll area's surface, so rows pass under it.
                    isSticky ? 'sticky top-0 z-10 bg-(--scroll-area-bg)' : null,
                    typeof className === 'function' ? className(rp) : className
                )
            }
            ref={insetRef}
        >
            {allowsDragging && (
                <Column
                    alignment='center'
                    className='px-2'
                    id='drag'
                    textValue=''
                    width={32}
                />
            )}

            {selectionBehavior === 'toggle' ? (
                <Column
                    alignment='center'
                    id='selection'
                    minWidth={32}
                    width={32}
                >
                    {selectionMode === 'multiple' ? (
                        <CheckboxField slot='selection'>
                            <CheckboxButton />
                        </CheckboxField>
                    ) : null}
                </Column>
            ) : null}

            <Collection items={props.columns}>{props.children}</Collection>
        </AriaTableHeader>
    )
}
TableHeader.displayName = 'TableHeader'
