import { delay, http, HttpResponse } from 'msw'

import type { ListStocksData, StockPage, StockWatchlistItem, ValidationError } from '../generated'

import { zListStocksQuery } from '../generated/zod.gen'
import { parseQuery } from './query'
import { STOCKS } from './stocks-data'

/** The query `listStocks` takes, with every parameter optional. */
export type QueryStocksParams = NonNullable<ListStocksData['query']>

export const DEFAULT_PAGE_SIZE = 10
export const MAX_PAGE_SIZE = 100

/** Filters, sorts and slices the stocks the way a server would. */
export function queryStocks({
  direction = 'asc',
  page = 1,
  pageSize = DEFAULT_PAGE_SIZE,
  search,
  sort,
}: QueryStocksParams = {}): StockPage {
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

function compareStocks(a: StockWatchlistItem, b: StockWatchlistItem, sort: keyof StockWatchlistItem): number {
  const left = a[sort]
  const right = b[sort]
  if (typeof left === 'number' && typeof right === 'number') return left - right
  return String(left).localeCompare(String(right), 'en')
}

/** Answers `GET /api/stocks` on any origin, validated by the spec. */
export const listStocksHandler = http.get<never, never, StockPage | ValidationError>('*/api/stocks', async ({ request }) => {
  // A realistic, random latency in the browser; near-instant in Node tests.
  await delay()

  const parsed = parseQuery(zListStocksQuery, new URL(request.url).searchParams)

  if (!parsed.success) {
    const issues = parsed.error.issues.map((issue) => ({ message: issue.message, path: issue.path.map(String) }))
    return HttpResponse.json({ error: 'Invalid query parameters', issues }, { status: 400 })
  }

  return HttpResponse.json(queryStocks(parsed.data))
})
