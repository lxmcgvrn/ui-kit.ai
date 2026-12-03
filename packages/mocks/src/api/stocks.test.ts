import { describe, expect, test } from 'vitest'

import type { StockWatchlistItem } from '../generated'

import { listStocksHandler, queryStocks } from './stocks'
import { STOCKS } from './stocks-data'

describe('queryStocks', () => {
  test('slices the first page by default', () => {
    const { items, meta } = queryStocks({ pageSize: 10 })
    expect(items).toEqual(STOCKS.slice(0, 10))
    expect(meta).toEqual({ page: 1, pageSize: 10, total: STOCKS.length })
  })

  test('slices a later page', () => {
    expect(queryStocks({ page: 3, pageSize: 10 }).items).toEqual(STOCKS.slice(20, 30))
  })

  test('returns a short last page', () => {
    const lastPage = Math.ceil(STOCKS.length / 40)
    const { items } = queryStocks({ page: lastPage, pageSize: 40 })
    expect(items).toHaveLength(STOCKS.length - 40 * (lastPage - 1))
  })

  test('returns no items past the end but still counts the total', () => {
    const { items, meta } = queryStocks({ page: 999, pageSize: 10 })
    expect(items).toEqual([])
    expect(meta.total).toBe(STOCKS.length)
  })

  test('caps the page size at 100', () => {
    const { items, meta } = queryStocks({ pageSize: 5000 })
    expect(items).toHaveLength(100)
    expect(meta.pageSize).toBe(100)
  })

  test('sorts ascending on a numeric key numerically', () => {
    const prices = queryStocks({ direction: 'asc', pageSize: 100, sort: 'price_close' }).items.map((stock) => stock.price_close)
    expect(prices).toEqual([...prices].sort((a, b) => a - b))
  })

  test('sorts descending on a numeric key', () => {
    const prices = queryStocks({ direction: 'desc', pageSize: 100, sort: 'price_close' }).items.map((stock) => stock.price_close)
    expect(prices).toEqual([...prices].sort((a, b) => b - a))
  })

  test('sorts ascending on a string key', () => {
    const names = queryStocks({ direction: 'asc', pageSize: 100, sort: 'name' }).items.map((stock) => stock.name)
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b, 'en')))
  })

  test('sorts descending on a string key', () => {
    const names = queryStocks({ direction: 'desc', pageSize: 100, sort: 'name' }).items.map((stock) => stock.name)
    expect(names).toEqual([...names].sort((a, b) => b.localeCompare(a, 'en')))
  })

  test.each(['asc', 'desc'] as const)('breaks ties by id when sorting %s', (direction) => {
    const ids = queryStocks({ direction, pageSize: 100, sort: 'percent_change' }).items.map((stock) => stock.id)
    expect(ids.indexOf('GRSY')).toBe(ids.indexOf('JUSY') - 1)
  })

  test('filters by search, case-insensitively, across fields', () => {
    const { items, meta } = queryStocks({ search: 'aAPL' })
    expect(items.map((stock) => stock.id)).toEqual(['AAPL'])
    expect(meta.total).toBe(1)
  })

  test('combines search, sort and page', () => {
    const matching = STOCKS.filter((stock: StockWatchlistItem) => stock.name.includes('Systems'))
    const expected = [...matching].sort((a, b) => b.price_high - a.price_high || a.id.localeCompare(b.id)).slice(5, 10)

    const { items, meta } = queryStocks({ direction: 'desc', page: 2, pageSize: 5, search: 'Systems', sort: 'price_high' })

    expect(items).toEqual(expected)
    expect(meta).toEqual({ page: 2, pageSize: 5, total: matching.length })
  })
})

describe('the dataset', () => {
  test('has at least 100 rows with unique ids', () => {
    expect(STOCKS.length).toBeGreaterThanOrEqual(100)
    expect(new Set(STOCKS.map((stock) => stock.id)).size).toBe(STOCKS.length)
  })

  test('starts with the original tickers', () => {
    expect(STOCKS[0]?.id).toBe('AAPL')
  })
})

async function request(query: string) {
  const response = await listStocksHandler.run({
    request: new Request(`http://localhost/api/stocks${query}`),
    requestId: 'test',
    resolutionContext: { baseUrl: 'http://localhost' },
  })
  if (!response?.response) throw new Error('The handler did not respond')
  return response.response
}

describe('GET /api/stocks', () => {
  test('answers a valid query with items and meta', async () => {
    const response = await request('?page=2&pageSize=5&sort=name&direction=desc')
    const body = (await response.json()) as { items: unknown[]; meta: unknown }
    expect(response.status).toBe(200)
    expect(body.items).toHaveLength(5)
    expect(body.meta).toEqual({ page: 2, pageSize: 5, total: STOCKS.length })
  })

  test.each(['?page=0', '?page=abc', '?pageSize=0', '?pageSize=-3', '?sort=colour', '?direction=sideways'])(
    'answers %s with a 400',
    async (query) => {
      expect((await request(query)).status).toBe(400)
    }
  )
})
