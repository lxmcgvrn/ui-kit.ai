import type { ComponentPropsWithoutRef, ReactNode } from 'react'

import { useControlledState } from '@react-stately/utils'
import { LucideChevronLeft, LucideChevronRight, LucideChevronsLeft, LucideChevronsRight } from 'lucide-react'
import { createContext, use, useMemo } from 'react'
import { composeRenderProps, useLocale } from 'react-aria-components'
import { twMerge } from 'tailwind-merge'

import { Button, type ButtonProps } from '../button/button'
import { Label } from '../label/label'
import { ListBox, ListBoxItem } from '../list-box/list-box'
import { Popover } from '../popover/popover'
import { Select, SelectButton, type SelectProps } from '../select/select'
import { getPageItems } from './lib/get-page-items'
import { i18n } from './lib/i18n'

/* -------------------------------------------------------------------------------------------------
 * Pagination
 * -----------------------------------------------------------------------------------------------*/

export interface PaginationProps extends ComponentPropsWithoutRef<'nav'> {
  /** The initial page when uncontrolled, 1-based. Defaults to 1. */
  defaultPage?: number

  /** The initial page size when uncontrolled. Defaults to 10. */
  defaultPageSize?: number

  /** Called with the new page, 1-based, whenever the user changes it. */
  onPageChange?: (page: number) => void

  /** Called with the new page size when the user changes it. */
  onPageSizeChange?: (pageSize: number) => void

  /** The current page when controlled, 1-based. Out of range shows the nearest page. */
  page?: number

  /** The page size when controlled: the number of items on a full page. */
  pageSize?: number

  /** The number of items in total. With none, there are no pages. */
  total: number
}

/** Owns the page state and lays out the controls inside it as a `nav`. */
export function Pagination({
  'aria-label': ariaLabel = i18n.pagination.label,
  children,
  className,
  defaultPage = 1,
  defaultPageSize = 10,
  onPageChange,
  onPageSizeChange,
  page: pageProp,
  pageSize: pageSizeProp,
  total,
  ...props
}: PaginationProps) {
  const [requestedPage, setRequestedPage] = useControlledState(pageProp, defaultPage, onPageChange)
  const [requestedPageSize, setRequestedPageSize] = useControlledState(pageSizeProp, defaultPageSize, onPageSizeChange)

  const pageSize = Math.max(1, Math.floor(requestedPageSize))
  const itemCount = Math.max(0, Math.floor(total))
  const pageCount = Math.ceil(itemCount / pageSize)
  const page = Math.min(Math.max(Math.floor(requestedPage), 1), Math.max(pageCount, 1))
  const start = itemCount === 0 ? 0 : (page - 1) * pageSize + 1
  const end = Math.min(page * pageSize, itemCount)

  const context = useMemo<PaginationContextValue>(
    () => ({
      setPage: (next) => {
        setRequestedPage(Math.min(Math.max(Math.floor(next), 1), Math.max(pageCount, 1)))
      },
      setPageSize: (next) => {
        const nextSize = Math.max(1, Math.floor(next))
        setRequestedPageSize(nextSize)
        setRequestedPage(Math.floor(((page - 1) * pageSize) / nextSize) + 1)
      },
      state: { end, page, pageCount, pageSize, start, total: itemCount },
    }),
    [end, itemCount, page, pageCount, pageSize, setRequestedPage, setRequestedPageSize, start]
  )

  return (
    <PaginationContext value={context}>
      <nav
        {...props}
        aria-label={ariaLabel}
        className={twMerge('flex flex-wrap items-center gap-2', className)}
      >
        {children}
      </nav>
    </PaginationContext>
  )
}
Pagination.displayName = 'Pagination'

interface PaginationContextValue {
  setPage: (page: number) => void
  setPageSize: (pageSize: number) => void
  state: PaginationState
}

/** Lets the parts read and change the state the root owns. */
const PaginationContext = createContext<null | PaginationContextValue>(null)
PaginationContext.displayName = 'PaginationContext'

/* -------------------------------------------------------------------------------------------------
 * Pagination state
 * -----------------------------------------------------------------------------------------------*/

/** What the parts of a `Pagination` know about the current page. */
export interface PaginationState {
  /** The 1-based number of the last item on the page, or 0 with no items. */
  end: number

  /** The current page, 1-based, clamped into the range of pages. */
  page: number

  /** The number of pages. Zero when there are no items. */
  pageCount: number

  /** The number of items on a full page. */
  pageSize: number

  /** The 1-based number of the first item on the page, or 0 with no items. */
  start: number

  /** The number of items in total. */
  total: number
}

/* -------------------------------------------------------------------------------------------------
 * Pagination summary
 * -----------------------------------------------------------------------------------------------*/

export interface PaginationSummaryProps extends Omit<ComponentPropsWithoutRef<'span'>, 'children'> {
  /** Replaces the text "11-20 of 100". A function builds it from the state. */
  children?: ((state: PaginationState) => ReactNode) | ReactNode
}

/** Tells which items show, and announces the range when the page changes. */
export function PaginationSummary({ children, className, ...props }: PaginationSummaryProps) {
  const { state } = usePaginationContext('PaginationSummary')
  const format = useNumberFormat()
  const total = format.format(state.total)
  const text =
    state.total === 0
      ? i18n.pagination.summaryEmpty(total)
      : i18n.pagination.summary(format.format(state.start), format.format(state.end), total)

  return (
    <span
      aria-atomic
      aria-live='polite'
      {...props}
      className={twMerge('text-lo-contrast text-sm tabular-nums', className)}
    >
      {typeof children === 'function' ? children(state) : (children ?? text)}
    </span>
  )
}
PaginationSummary.displayName = 'PaginationSummary'

function usePaginationContext(part: string) {
  const context = use(PaginationContext)
  if (context == null) throw new Error(`${part} must be rendered inside a Pagination`)
  return context
}

/** Formats numbers for the locale the app (or its `I18nProvider`) runs in. */
function useNumberFormat() {
  const { locale } = useLocale()
  return useMemo(() => new Intl.NumberFormat(locale), [locale])
}

/* -------------------------------------------------------------------------------------------------
 * Pagination first
 * -----------------------------------------------------------------------------------------------*/

export interface PaginationFirstProps extends PaginationButtonProps {}

/** Jumps to the first page. */
export function PaginationFirst(props: PaginationFirstProps) {
  const { setPage, state } = usePaginationContext('PaginationFirst')

  return (
    <PaginationIconButton
      aria-label={i18n.pagination.first}
      icon={<LucideChevronsLeft className='rtl:rotate-180' />}
      isAtBound={state.page <= 1}
      onStep={() => {
        setPage(1)
      }}
      {...props}
    />
  )
}
PaginationFirst.displayName = 'PaginationFirst'

/** Props shared by the buttons that step the page. */
interface PaginationButtonProps extends Omit<ButtonProps, 'isIcon'> {}

interface PaginationIconButtonProps extends PaginationButtonProps {
  icon: ReactNode
  isAtBound: boolean
  onStep: () => void
}

/** An icon button that steps the page after the consumer's own `onPress`. */
function PaginationIconButton({ children, icon, isAtBound, isDisabled, onPress, onStep, ...props }: PaginationIconButtonProps) {
  return (
    <Button
      variant='tertiary'
      {...props}
      isDisabled={isAtBound || isDisabled}
      isIcon
      onPress={(event) => {
        onPress?.(event)
        onStep()
      }}
    >
      {children ?? icon}
    </Button>
  )
}
PaginationIconButton.displayName = 'PaginationIconButton'

/* -------------------------------------------------------------------------------------------------
 * Pagination previous
 * -----------------------------------------------------------------------------------------------*/

export interface PaginationPreviousProps extends PaginationButtonProps {}

/** Steps to the previous page. */
export function PaginationPrevious(props: PaginationPreviousProps) {
  const { setPage, state } = usePaginationContext('PaginationPrevious')

  return (
    <PaginationIconButton
      aria-label={i18n.pagination.previous}
      icon={<LucideChevronLeft className='rtl:rotate-180' />}
      isAtBound={state.page <= 1}
      onStep={() => {
        setPage(state.page - 1)
      }}
      {...props}
    />
  )
}
PaginationPrevious.displayName = 'PaginationPrevious'

/* -------------------------------------------------------------------------------------------------
 * Pagination next
 * -----------------------------------------------------------------------------------------------*/

export interface PaginationNextProps extends PaginationButtonProps {}

/** Steps to the next page. */
export function PaginationNext(props: PaginationNextProps) {
  const { setPage, state } = usePaginationContext('PaginationNext')

  return (
    <PaginationIconButton
      aria-label={i18n.pagination.next}
      icon={<LucideChevronRight className='rtl:rotate-180' />}
      isAtBound={state.page >= state.pageCount}
      onStep={() => {
        setPage(state.page + 1)
      }}
      {...props}
    />
  )
}
PaginationNext.displayName = 'PaginationNext'

/* -------------------------------------------------------------------------------------------------
 * Pagination last
 * -----------------------------------------------------------------------------------------------*/

export interface PaginationLastProps extends PaginationButtonProps {}

/** Jumps to the last page. */
export function PaginationLast(props: PaginationLastProps) {
  const { setPage, state } = usePaginationContext('PaginationLast')

  return (
    <PaginationIconButton
      aria-label={i18n.pagination.last}
      icon={<LucideChevronsRight className='rtl:rotate-180' />}
      isAtBound={state.page >= state.pageCount}
      onStep={() => {
        setPage(state.pageCount)
      }}
      {...props}
    />
  )
}
PaginationLast.displayName = 'PaginationLast'

/* -------------------------------------------------------------------------------------------------
 * Pagination pages
 * -----------------------------------------------------------------------------------------------*/

export interface PaginationPagesProps extends ComponentPropsWithoutRef<'ol'> {
  /** The number of pages shown on each side of the current page. Defaults to 1. */
  siblingCount?: number
}

/** A button for each page, with ellipses for the runs left out. */
export function PaginationPages({ className, siblingCount = 1, ...props }: PaginationPagesProps) {
  const { setPage, state } = usePaginationContext('PaginationPages')
  const { page, pageCount } = state
  const format = useNumberFormat()

  return (
    <ol
      {...props}
      className={twMerge('flex items-center gap-1', className)}
    >
      {getPageItems({ page, pageCount, siblingCount }).map((item) =>
        typeof item === 'number' ? (
          <li key={item}>
            <Button
              aria-current={item === page ? 'page' : undefined}
              aria-label={i18n.pagination.page(format.format(item))}
              className='min-w-(--height-ui-element) px-2 tabular-nums'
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
            className='text-placeholder w-(--height-ui-element) text-center text-sm select-none'
            key={item}
          >
            &hellip;
          </li>
        )
      )}
    </ol>
  )
}
PaginationPages.displayName = 'PaginationPages'

/* -------------------------------------------------------------------------------------------------
 * Pagination page size
 * -----------------------------------------------------------------------------------------------*/

export interface PaginationPageSizeProps extends Omit<SelectProps, 'children' | 'defaultValue' | 'onChange' | 'selectionMode' | 'value'> {
  /** Replaces the label text "Rows per page". */
  children?: ReactNode

  /** The page sizes to offer. Defaults to 10, 20 and 50. */
  options?: number[]
}

/** A labelled select for the page size. The page keeps the first item in view. */
export function PaginationPageSize({ children, className, options = DEFAULT_PAGE_SIZE_OPTIONS, ...props }: PaginationPageSizeProps) {
  const { setPageSize, state } = usePaginationContext('PaginationPageSize')
  const format = useNumberFormat()
  const sizes = options.includes(state.pageSize) ? options : [...options, state.pageSize].sort((a, b) => a - b)

  return (
    <Select
      {...props}
      className={composeRenderProps(className, (className) => twMerge('flex w-auto items-center gap-2', className))}
      onChange={(key) => {
        setPageSize(Number(key))
      }}
      value={String(state.pageSize)}
    >
      <Label className='mb-0 whitespace-nowrap'>{children ?? i18n.pagination.pageSize}</Label>
      <SelectButton className='w-auto min-w-20' />
      <Popover>
        <ListBox>
          {sizes.map((size) => (
            <ListBoxItem
              id={String(size)}
              key={size}
            >
              {format.format(size)}
            </ListBoxItem>
          ))}
        </ListBox>
      </Popover>
    </Select>
  )
}
PaginationPageSize.displayName = 'PaginationPageSize'

const DEFAULT_PAGE_SIZE_OPTIONS = [10, 20, 50]
