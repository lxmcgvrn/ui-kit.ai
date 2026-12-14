import type { ComponentProps, ReactNode } from 'react'

import {
    ChevronLeftIcon,
    ChevronRightIcon,
    ChevronsLeftIcon,
    ChevronsRightIcon,
} from 'lucide-react'
import { useEffect, useMemo, useRef } from 'react'
import { useLocale } from 'react-aria-components'
import { twMerge } from 'tailwind-merge'

import { useControlledState } from '../hooks/use-controlled-state'
import { i18n } from '../i18n'
import { Button } from './button'
import { Label } from './label'
import { Select, SelectButton } from './select'

export type PaginationProps = Omit<ComponentProps<'nav'>, 'children'> & {
    /**
     * Names the navigation landmark. Defaults to "Pagination".
     */
    'aria-label'?: string
    className?: string
    /**
     * The initial page when uncontrolled, 1-based. Defaults to 1.
     */
    defaultPage?: number
    /**
     * The initial page size when uncontrolled. Defaults to 10.
     */
    defaultPageSize?: number
    /**
     * Shows a loading summary and disables the page size select, e.g. while
     * the total is still being fetched.
     */
    isLoading?: boolean
    /**
     * Called with the new page, 1-based, whenever the user changes it.
     */
    onPageChange?: (page: number) => void
    /**
     * Called with the new page size when the user picks one.
     */
    onPageSizeChange?: (pageSize: number) => void
    /**
     * The current page when controlled, 1-based. Out of range shows the
     * nearest page.
     */
    page?: number
    /**
     * The page size when controlled: the number of items on a full page.
     */
    pageSize?: number
    /**
     * The page sizes to offer. Defaults to 10, 20 and 50.
     */
    pageSizeOptions?: number[]
    /**
     * The number of pages shown on each side of the current page. Defaults
     * to 1.
     */
    siblingCount?: number
    /**
     * The number of items in total. With none, there are no pages.
     */
    total: number
}

/**
 * Pagination lets a user step through a long list a page at a time. It
 * shows which items are in view, buttons for the pages, and a select for the
 * page size.
 */
export function Pagination({
    'aria-label': ariaLabel = i18n.pagination.label,
    className,
    defaultPage = 1,
    defaultPageSize = 10,
    isLoading = false,
    onPageChange,
    onPageSizeChange,
    page: pageProp,
    pageSize: pageSizeProp,
    pageSizeOptions = DEFAULT_PAGE_SIZE_OPTIONS,
    siblingCount = 1,
    total,
    ...props
}: PaginationProps) {
    const [requestedPage, setRequestedPage] = useControlledState(
        pageProp,
        defaultPage,
        onPageChange
    )
    const [requestedPageSize, setRequestedPageSize] = useControlledState(
        pageSizeProp,
        defaultPageSize,
        onPageSizeChange
    )
    const format = useNumberFormat()

    const pageSize = Math.max(1, Math.floor(requestedPageSize))
    const itemCount = Math.max(0, Math.floor(total))
    const pageCount = Math.ceil(itemCount / pageSize)
    const page = clamp(Math.floor(requestedPage), 1, Math.max(pageCount, 1))
    const start = itemCount === 0 ? 0 : (page - 1) * pageSize + 1
    const end = Math.min(page * pageSize, itemCount)

    const setPage = (next: number) => {
        setRequestedPage(clamp(next, 1, Math.max(pageCount, 1)))
    }

    // Reports a page pulled into range, once the total is known.
    useEffect(() => {
        if (!isLoading && page !== requestedPage) setRequestedPage(page)
    }, [isLoading, page, requestedPage, setRequestedPage])

    const stepsRef = useRef<HTMLDivElement>(null)
    const shouldRescueFocus = useRef(false)

    // Stepping to either end disables the pressed step, which drops its focus.
    const step = (next: number) => {
        shouldRescueFocus.current = next <= 1 || next >= pageCount
        setPage(next)
    }

    useEffect(() => {
        if (!shouldRescueFocus.current) return
        shouldRescueFocus.current = false
        const focused = document.activeElement
        if (focused != null && focused !== document.body && !focused.matches(':disabled')) return
        stepsRef.current?.querySelector<HTMLElement>('[aria-current="page"]')?.focus()
    }, [page, pageCount])

    // Keep the first item in view.
    const setPageSize = (next: number) => {
        setRequestedPageSize(next)
        setRequestedPage(Math.floor(((page - 1) * pageSize) / next) + 1)
    }

    const sizes = pageSizeOptions.includes(pageSize)
        ? pageSizeOptions
        : [...pageSizeOptions, pageSize].sort((a, b) => a - b)

    let summary = i18n.pagination.summary(
        format.format(start),
        format.format(end),
        format.format(itemCount)
    )
    if (itemCount === 0) summary = i18n.pagination.summaryEmpty(format.format(0))
    if (isLoading) summary = i18n.pagination.loading

    return (
        <nav
            {...props}
            aria-label={ariaLabel}
            className={twMerge('grid grid-cols-[1fr_auto_1fr] items-center gap-2', className)}
        >
            <span
                aria-atomic
                aria-live='polite'
                className='text-lo-contrast justify-self-start text-sm tabular-nums'
            >
                {summary}
            </span>

            <div
                className='flex items-center gap-1'
                ref={stepsRef}
            >
                <PaginationStep
                    icon={<ChevronsLeftIcon className='rtl:rotate-180' />}
                    isDisabled={page <= 1}
                    label={i18n.pagination.first}
                    onPress={() => {
                        step(1)
                    }}
                />
                <PaginationStep
                    icon={<ChevronLeftIcon className='rtl:rotate-180' />}
                    isDisabled={page <= 1}
                    label={i18n.pagination.previous}
                    onPress={() => {
                        step(page - 1)
                    }}
                />
                <ol className='flex items-center gap-1'>
                    {getPageItems({ page, pageCount, siblingCount }).map((item) =>
                        typeof item === 'number' ? (
                            <li key={item}>
                                <Button
                                    aria-current={item === page ? 'page' : undefined}
                                    aria-label={i18n.pagination.page(format.format(item))}
                                    className='min-w-[theme(height.ui-element)] px-2 tabular-nums'
                                    onPress={() => {
                                        setPage(item)
                                    }}
                                    variant={item === page ? 'secondary' : 'tertiary'}
                                >
                                    {format.format(item)}
                                </Button>
                            </li>
                        ) : (
                            <li
                                aria-hidden
                                className='text-placeholder w-[theme(height.ui-element)] text-center text-sm select-none'
                                key={item}
                            >
                                &hellip;
                            </li>
                        )
                    )}
                </ol>
                <PaginationStep
                    icon={<ChevronRightIcon className='rtl:rotate-180' />}
                    isDisabled={page >= pageCount}
                    label={i18n.pagination.next}
                    onPress={() => {
                        step(page + 1)
                    }}
                />
                <PaginationStep
                    icon={<ChevronsRightIcon className='rtl:rotate-180' />}
                    isDisabled={page >= pageCount}
                    label={i18n.pagination.last}
                    onPress={() => {
                        step(pageCount)
                    }}
                />
            </div>

            <Select
                className='flex w-auto items-center gap-2 justify-self-end'
                isDisabled={isLoading}
                items={sizes.map((size) => ({ id: String(size), textValue: format.format(size) }))}
                onChange={(key) => {
                    if (key != null) setPageSize(Number(key))
                }}
                value={String(pageSize)}
            >
                <Label className='mb-0 whitespace-nowrap'>{i18n.pagination.pageSize}</Label>
                <SelectButton className='w-auto min-w-20' />
            </Select>
        </nav>
    )
}
Pagination.displayName = 'Pagination'

const DEFAULT_PAGE_SIZE_OPTIONS = [10, 20, 50]

/** The first and last page, the current page, and two ellipses. */
const FIXED_SLOTS = 5

/**
 * A page number, or a marker for a run of pages left out at the start or
 * the end.
 */
export type PageItem = 'ellipsis-end' | 'ellipsis-start' | number

/**
 * Lists the pages to show, with markers for the runs left out. The list
 * keeps the same length as the current page moves.
 *
 * @example
 * getPageItems({ page: 10, pageCount: 20 })
 * // [1, 'ellipsis-start', 9, 10, 11, 'ellipsis-end', 20]
 */
export function getPageItems({
    page,
    pageCount,
    siblingCount = 1,
}: {
    /** The current page, 1-based. Out of range counts as the nearest page. */
    page: number
    pageCount: number
    /** The number of pages shown on each side of the current page. */
    siblingCount?: number
}): PageItem[] {
    if (pageCount < 1) return []

    const siblings = Math.max(0, Math.floor(siblingCount))
    const current = clamp(Math.floor(page), 1, pageCount)

    if (pageCount <= siblings * 2 + FIXED_SLOTS) return range(1, pageCount)

    const hasStartGap = current - siblings > 3
    const hasEndGap = current + siblings < pageCount - 2
    const edgeCount = siblings * 2 + 3

    if (!hasStartGap) return [...range(1, edgeCount), 'ellipsis-end', pageCount]
    if (!hasEndGap) return [1, 'ellipsis-start', ...range(pageCount - edgeCount + 1, pageCount)]

    return [
        1,
        'ellipsis-start',
        ...range(current - siblings, current + siblings),
        'ellipsis-end',
        pageCount,
    ]
}
getPageItems.displayName = 'getPageItems'

function clamp(value: number, min: number, max: number) {
    return Math.min(Math.max(value, min), max)
}

function PaginationStep({
    icon,
    isDisabled,
    label,
    onPress,
}: {
    icon: ReactNode
    isDisabled: boolean
    label: string
    onPress: () => void
}) {
    return (
        <Button
            aria-label={label}
            isDisabled={isDisabled}
            isIcon
            onPress={onPress}
            variant='tertiary'
        >
            {icon}
        </Button>
    )
}
PaginationStep.displayName = 'PaginationStep'

function range(from: number, to: number) {
    return Array.from({ length: to - from + 1 }, (_, index) => from + index)
}

/** Formats numbers for the locale the app, or its `I18nProvider`, runs in. */
function useNumberFormat() {
    const { locale } = useLocale()
    return useMemo(() => new Intl.NumberFormat(locale), [locale])
}
