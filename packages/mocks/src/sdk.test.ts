import { QueryClient } from '@tanstack/react-query'
import { setupServer } from 'msw/node'
import { afterAll, beforeAll, expect, test } from 'vitest'

import { handlers } from './handlers'
import { createClient, createConfig, listStocks, listStocksOptions } from './sdk'

const server = setupServer(...handlers)
const client = createClient(createConfig({ baseUrl: 'http://localhost/api' }))

beforeAll(() => {
  server.listen({ onUnhandledRequest: 'error' })
})

afterAll(() => {
  server.close()
})

test('the SDK reads a page of stocks from the mock API', async () => {
  const { data } = await listStocks({ client, query: { page: 2, pageSize: 5, sort: 'name' }, throwOnError: true })

  expect(data.items).toHaveLength(5)
  expect(data.meta).toMatchObject({ page: 2, pageSize: 5 })
})

test('the SDK returns a 400 as an error', async () => {
  const { error, response } = await listStocks({ client, query: { page: 0 } })

  expect(response?.status).toBe(400)
  expect(error?.error).toBe('Invalid query parameters')
})

test('query options fetch through React Query', async () => {
  const queryClient = new QueryClient()
  const page = await queryClient.query(listStocksOptions({ client, query: { pageSize: 3 } }))

  expect(page.items).toHaveLength(3)
})
