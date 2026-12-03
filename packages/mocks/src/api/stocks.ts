import { delay, http, HttpResponse } from 'msw'
import { z } from 'zod'

import { STOCKS } from './stocks-data'

export interface ListStockWatchlistItemsResponse {
  items: StockWatchlistItem[]
  meta: {
    page: number
    pageSize: number
    total: number
  }
}

export interface QueryStocksParams {
  direction?: SortDirection
  /** 1-based page number. */
  page?: number
  /** Rows per page; capped at {@link MAX_PAGE_SIZE}. */
  pageSize?: number
  search?: string
  sort?: StockSortKey
}

export type SortDirection = 'asc' | 'desc'

export type StockSortKey = keyof StockWatchlistItem

export interface StockWatchlistItem {
  id: string
  name: string
  percent_change: number
  price_close: number
  price_high: number
  price_open: number
}

export const DEFAULT_PAGE_SIZE = 10
export const MAX_PAGE_SIZE = 100

const SORT_KEYS = ['id', 'name', 'percent_change', 'price_close', 'price_high', 'price_open'] as const satisfies StockSortKey[]

/** Filters, sorts and slices the stocks the way a server would. */
export function queryStocks({
  direction = 'asc',
  page = 1,
  pageSize = DEFAULT_PAGE_SIZE,
  search,
  sort,
}: QueryStocksParams = {}): ListStockWatchlistItemsResponse {
  const size = Math.min(pageSize, MAX_PAGE_SIZE)
  const needle = search?.toLowerCase() ?? ''

  const matches =
    needle === ''
      ? [...STOCKS]
      : STOCKS.filter((stock) => Object.values(stock).some((value) => String(value).toLowerCase().includes(needle)))

  if (sort != null) {
    const sign = direction === 'asc' ? 1 : -1
    matches.sort((a, b) => sign * compareStocks(a, b, sort) || a.id.localeCompare(b.id, 'en'))
  }

  const start = (page - 1) * size

  return {
    items: matches.slice(start, start + size),
    meta: { page, pageSize: size, total: matches.length },
  }
}

function compareStocks(a: StockWatchlistItem, b: StockWatchlistItem, sort: StockSortKey): number {
  const left = a[sort]
  const right = b[sort]
  if (typeof left === 'number' && typeof right === 'number') return left - right
  return String(left).localeCompare(String(right), 'en')
}

const searchParamsSchema = z.object({
  direction: z.enum(['asc', 'desc']).optional(),
  page: z.coerce.number().int().min(1).optional(),
  pageSize: z.coerce.number().int().min(1).optional(),
  search: z.string().optional(),
  sort: z.enum(SORT_KEYS).optional(),
})

export type GetStockWatchlistItemsData = z.input<typeof searchParamsSchema>

const getRandomNumber = (min: number, max: number): number => Math.floor(min + Math.random() * (max - min + 1))

export const getStocksHandler = http.get('/stocks', async ({ request }) => {
  await delay(getRandomNumber(300, 1200))

  const parsed = searchParamsSchema.safeParse(Object.fromEntries(new URL(request.url).searchParams))

  if (!parsed.success) {
    return HttpResponse.json({ error: 'Invalid search params', issues: parsed.error.issues }, { status: 400 })
  }

  return HttpResponse.json(queryStocks(parsed.data))
})
