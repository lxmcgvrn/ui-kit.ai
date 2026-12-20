'use client'

import type {
    ColumnProps as AriaColumnProps,
    RowProps as AriaRowProps,
    TableBodyProps as AriaTableBodyProps,
    TableHeaderProps as AriaTableHeaderProps,
    TableProps as AriaTableProps,
    CellProps as RACCellProps,
    ResizableTableContainerProps as RACResizableTableContainerProps,
    SortDirection,
} from 'react-aria-components'

import { IconArrowsUpDown, IconArrowUp } from '@tabler/icons-react'
import {
    Button as AriaButton,
    Cell as AriaCell,
    Column as AriaColumn,
    Row as AriaRow,
    Table as AriaTable,
    ResizableTableContainer as AriaTableContainer,
    TableHeader as AriaTableHeader,
    Collection,
    // ColumnResizer,
    Group,
    TableBody as RACTableBody,
    useTableOptions,
} from 'react-aria-components'
import { tv, twMerge } from 'tailwind-variants'

import { CheckboxButton, CheckboxField } from '../checkbox-field/checkbox-field'
import { Skeleton } from '../skeleton/skeleton'

/* -----------------------------------------------------------------------------
 * Table
 * ---------------------------------------------------------------------------*/

export interface TableProps extends AriaTableProps {
    /**
     * Whether to remove the padding before the first column and after the last, to line the table up with the content around it.
     */
    isCompact?: boolean
}

/**
 * {@linkcode Table} shows data in rows and columns, which a user can select and navigate with arrow keys.
 *
 * @see https://react-aria.adobe.com/Table
 */
export function Table({ className, isCompact, ...props }: TableProps) {
    return (
        <AriaTable
            {...props}
            className={(rp) =>
                twMerge(
                    'group/table w-full border-separate border-spacing-0 focus:outline-0',
                    typeof className === 'function' ? className(rp) : className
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
     * Whether to show a loading placeholder in place of the content.
     */
    showSkeleton?: boolean
}

/**
 * {@linkcode Cell} is one cell in a {@linkcode Row} of a {@linkcode Table}.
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

const cellStyles = tv({
    base: [
        'text-sm',
        'px-4 py-2',
        'transition-colors',
        '-outline-offset-2',
        'group-data-compact/table:first:pl-0 group-data-compact/table:last:pr-0',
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

export interface ColumnProps extends AriaColumnProps {
    /**
     * How the content is aligned horizontally.
     */
    alignment?: 'center' | 'end' | 'start'
}

/**
 * {@linkcode Column} is one column of a {@linkcode Table}.
 */
export function Column({ alignment, children, className, textValue, ...props }: ColumnProps) {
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

                    {/* {props.width != null && <ColumnResizer className={resizerStyles()} />} */}
                </div>
            )}
        </AriaColumn>
    )
}
Column.displayName = 'Column'

const columnWrapperStyles = tv({
    base: [
        'group/column',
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
        'group-data-compact/table:group-first/column:pl-0',
        'group-data-compact/table:group-last/column:pr-0',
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

/* -----------------------------------------------------------------------------
 * ResizableTableContainer
 * ---------------------------------------------------------------------------*/

export interface ResizableTableContainerProps extends RACResizableTableContainerProps {}

/**
 * {@linkcode ResizableTableContainer} holds a {@linkcode Table} whose columns people can resize.
 */
export function ResizableTableContainer(props: ResizableTableContainerProps) {
    return (
        <AriaTableContainer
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

export interface RowProps<TColumn extends object> extends AriaRowProps<TColumn> {}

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

/* -----------------------------------------------------------------------------
 * TableBody
 * ---------------------------------------------------------------------------*/

export interface TableBodyProps<T extends object> extends AriaTableBodyProps<T> {}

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

export interface TableHeaderProps<TColumn extends object> extends AriaTableHeaderProps<TColumn> {}

/**
 * {@linkcode TableHeader} is the header of a {@linkcode Table}, which holds its columns.
 */
export function TableHeader<TColumn extends object>({ ...props }: TableHeaderProps<TColumn>) {
    const { allowsDragging, selectionBehavior, selectionMode } = useTableOptions()

    return (
        <AriaTableHeader {...props}>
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
