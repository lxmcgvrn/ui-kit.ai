'use client'

import type { ForwardedRef } from 'react'
import type {
    CellProps as RACCellProps,
    ColumnProps as RACColumnProps,
    ResizableTableContainerProps as RACResizableTableContainerProps,
    RowProps as RACRowProps,
    SortDirection as RACSortDirection,
    TableBodyProps as RACTableBodyProps,
    TableHeaderProps as RACTableHeaderProps,
    TableProps as RACTableProps,
} from 'react-aria-components'

import { IconArrowsUpDown, IconArrowUp } from '@tabler/icons-react'
import {
    Button as RACButton,
    Cell as RACCell,
    Collection as RACCollection,
    Column as RACColumn,
    // ColumnResizer,
    Group as RACGroup,
    ResizableTableContainer as RACResizableTableContainer,
    Row as RACRow,
    Table as RACTable,
    TableBody as RACTableBody,
    TableHeader as RACTableHeader,
    useTableOptions,
} from 'react-aria-components'
import { tv, twMerge } from 'tailwind-variants'

import { CheckboxButton, CheckboxField } from '../checkbox-field/checkbox-field'
import { Skeleton } from '../skeleton/skeleton'

/* -----------------------------------------------------------------------------
 * Table
 * ---------------------------------------------------------------------------*/

export interface TableProps extends RACTableProps {
    /**
     * Whether to remove the padding before the first column and after the last, to line the table up with the content around it.
     */
    isCompact?: boolean
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLTableElement>
}

/**
 * {@linkcode Table} shows data in rows and columns, which a user can select and navigate with arrow keys.
 *
 * @see https://react-aria.adobe.com/Table
 */
export function Table({ className, isCompact, ...props }: TableProps) {
    return (
        <RACTable
            {...props}
            className={(renderProps) =>
                twMerge(
                    'group/table w-full border-separate border-spacing-0 focus:outline-0',
                    typeof className === 'function' ? className(renderProps) : className
                )
            }
            data-compact={isCompact === true || undefined}
        />
    )
}
Table.displayName = 'Table'

/* -----------------------------------------------------------------------------
 * Cell
 * ---------------------------------------------------------------------------*/

export interface CellProps extends RACCellProps {
    /**
     * How the content is aligned horizontally.
     */
    alignment?: 'center' | 'end' | 'start'
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLTableCellElement>
    /**
     * Whether to show a loading placeholder in place of the content.
     */
    showSkeleton?: boolean
}

/**
 * {@linkcode Cell} is one cell in a {@linkcode Row} of a {@linkcode Table}.
 */
export function Cell({ alignment, children, className, showSkeleton, ...props }: CellProps) {
    return (
        <RACCell
            {...props}
            className={(renderProps) =>
                twMerge(
                    cellStyles({ alignment }),
                    typeof className === 'function' ? className(renderProps) : className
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
        </RACCell>
    )
}
Cell.displayName = 'Cell'

const cellStyles = tv({
    base: [
        'text-sm',
        'px-4 py-2',
        'transition-colors',
        'focus-ring-inset',
        'group-data-compact/table:first:pl-0 group-data-compact/table:last:pr-0',
        // border styles
        'border-lo-contrast border-b group-last/row:border-b-0',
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

const getRandomNumber = (min: number = 0, max: number = 100): number => {
    return Math.floor(min + Math.random() * (max - min + 1))
}

/* -----------------------------------------------------------------------------
 * Column
 * ---------------------------------------------------------------------------*/

export interface ColumnProps extends RACColumnProps {
    /**
     * How the content is aligned horizontally.
     */
    alignment?: 'center' | 'end' | 'start'
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLTableCellElement>
}

/**
 * {@linkcode Column} is one column of a {@linkcode Table}.
 */
export function Column({ alignment, children, className, textValue, ...props }: ColumnProps) {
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
                    </RACGroup>

                    {/* {props.width != null && <ColumnResizer className={resizerStyles()} />} */}
                </div>
            )}
        </RACColumn>
    )
}
Column.displayName = 'Column'

const columnWrapperStyles = tv({
    base: [
        'group/column',
        'border-lo-contrast border-b',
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
        'group-data-compact/table:group-first/column:pl-0',
        'group-data-compact/table:group-last/column:pr-0',
        'font-semibold',
        'flex flex-1 items-center gap-1',
        'focus-ring-inset',
    ],
    variants: {
        alignment: {
            center: 'justify-center',
            end: 'justify-end',
            start: 'justify-start',
        },
    },
})

function ColumnSortControl({ sortDirection }: { sortDirection: RACSortDirection | undefined }) {
    return (
        <span
            className={twMerge(
                'flex',
                'svg-lh',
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

/* -----------------------------------------------------------------------------
 * ResizableTableContainer
 * ---------------------------------------------------------------------------*/

export interface ResizableTableContainerProps extends RACResizableTableContainerProps {
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLDivElement>
}

/**
 * {@linkcode ResizableTableContainer} holds a {@linkcode Table} whose columns people can resize.
 */
export function ResizableTableContainer(props: ResizableTableContainerProps) {
    return (
        <RACResizableTableContainer
            {...props}
            className={twMerge(
                'relative',
                'w-full',
                'scrollbar-thin overflow-auto',
                props.className
            )}
        />
    )
}
ResizableTableContainer.displayName = 'ResizableTableContainer'

/* -----------------------------------------------------------------------------
 * Row
 * ---------------------------------------------------------------------------*/

export interface RowProps<TColumn extends object> extends RACRowProps<TColumn> {
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLTableRowElement>
}

/**
 * {@linkcode Row} is one row of a {@linkcode Table}.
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
        <RACRow
            id={id}
            {...props}
            className={(renderProps) =>
                twMerge(
                    rowStyles(),
                    typeof className === 'function' ? className(renderProps) : className
                )
            }
        >
            {allowsDragging && (
                <Cell
                    alignment='center'
                    className='px-2'
                >
                    <RACButton slot='drag'>≡</RACButton>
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
            <RACCollection items={columns}>{children}</RACCollection>
        </RACRow>
    )
}
Row.displayName = 'Row'

const rowStyles = tv({
    base: [
        'group/row',
        'w-full',
        'focus-ring-inset relative',
        'text-hi-contrast disabled:text-placeholder',
        'transition-colors',
        // hover styles
        'hover:bg-tint-lo-contrast hover:select-none',
        'hover:cursor-pointer hover:disabled:cursor-not-allowed',
        // pressed styles
        'pressed:bg-tint-lo-contrast',
        // selected styles
        'selected:select-none',
        'selected:bg-tint-lo-contrast',
    ],
})

/* -----------------------------------------------------------------------------
 * TableBody
 * ---------------------------------------------------------------------------*/

export interface TableBodyProps<T extends object> extends RACTableBodyProps<T> {
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLTableSectionElement>
}

/**
 * {@linkcode TableBody} is the body of a {@linkcode Table}, which holds its rows.
 */
export function TableBody<T extends object>(props: TableBodyProps<T>) {
    return <RACTableBody<T> {...props} />
}
TableBody.displayName = 'TableBody'

/* -----------------------------------------------------------------------------
 * TableHeader
 * ---------------------------------------------------------------------------*/

export interface TableHeaderProps<TColumn extends object> extends RACTableHeaderProps<TColumn> {
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLTableSectionElement>
}

/**
 * {@linkcode TableHeader} is the header of a {@linkcode Table}, which holds its columns.
 */
export function TableHeader<TColumn extends object>({ ...props }: TableHeaderProps<TColumn>) {
    const { allowsDragging, selectionBehavior, selectionMode } = useTableOptions()

    return (
        <RACTableHeader {...props}>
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

            <RACCollection items={props.columns}>{props.children}</RACCollection>
        </RACTableHeader>
    )
}
TableHeader.displayName = 'TableHeader'
