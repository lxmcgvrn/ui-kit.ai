import { delay, http, HttpResponse } from 'msw'

import type { Page, Transaction, TransactionDateRange, TransactionSortKey } from '~/types/api'

import { createTransactionInputSchema } from '~/features/transactions/api/create-transaction'

import { db } from '../db'

/** The value each sort key orders by. Amounts sort by sign, then size. */
const SORT_VALUES: Record<TransactionSortKey, (txn: Transaction) => number | string> = {
  amount: (txn) => (txn.direction === 'credit' ? txn.amount : -txn.amount),
  counterparty: (txn) => txn.counterparty,
  created_at: (txn) => txn.created_at,
  state: (txn) => txn.state,
  type: (txn) => txn.type,
}

const DAY = 86_400_000

/** The days each date filter reaches back. */
const DATE_RANGE_DAYS: Record<TransactionDateRange, number> = {
  'last-30-days': 30,
  'last-7-days': 7,
  'last-90-days': 90,
}

export const transactionsHandlers = [
  http.get('/api/transactions', async ({ request }) => {
    await delay()
    const params = new URL(request.url).searchParams
    const page = Number(params.get('page') ?? 1)
    const pageSize = Math.min(Number(params.get('pageSize') ?? 10), 100)
    const search = params.get('search')?.toLowerCase() ?? ''

    const matches = db.transactions.filter(
      (txn) =>
        matchesList(params, 'state', txn.state) &&
        matchesList(params, 'type', txn.type) &&
        matchesDateRange(params, txn.created_at) &&
        (txn.reference.toLowerCase().includes(search) || txn.counterparty.toLowerCase().includes(search))
    )
    sortTransactions(matches, params)

    return HttpResponse.json<Page<Transaction>>({
      items: matches.slice((page - 1) * pageSize, page * pageSize),
      meta: { total: matches.length },
    })
  }),

  http.get('/api/transactions/:id', async ({ params }) => {
    await delay()
    const transaction = db.transactions.find((txn) => txn.id === params.id)
    return transaction == null ? new HttpResponse(null, { status: 404 }) : HttpResponse.json(transaction)
  }),

  http.post('/api/transactions', async ({ request }) => {
    await delay(800)
    const parsed = createTransactionInputSchema.safeParse(await request.json())
    if (!parsed.success) return HttpResponse.json(parsed.error.flatten(), { status: 400 })

    const account = db.accounts.find((acc) => acc.id === parsed.data.account_id)
    if (account == null) return HttpResponse.json({ formErrors: ['Unknown account'] }, { status: 400 })

    account.balance -= parsed.data.amount
    const transaction: Transaction = {
      ...parsed.data,
      created_at: new Date().toISOString(),
      currency: account.currency,
      direction: 'debit',
      id: `txn_${(1001 + db.transactions.length).toString()}`,
      state: 'pending',
      type: 'transfer',
    }
    db.transactions.unshift(transaction)
    return HttpResponse.json(transaction, { status: 201 })
  }),
]

function compare(a: number | string, b: number | string) {
  if (typeof a === 'number' && typeof b === 'number') return a - b
  return String(a).localeCompare(String(b))
}

/** Matches a transaction made within the `date` filter's range, if there is one. */
function matchesDateRange(params: URLSearchParams, createdAt: string) {
  const range = params.get('date')
  if (range == null || !(range in DATE_RANGE_DAYS)) return true
  return Date.parse(createdAt) >= Date.now() - DATE_RANGE_DAYS[range as TransactionDateRange] * DAY
}

/** Matches any of the comma-separated `key` values; no param matches all. */
function matchesList(params: URLSearchParams, key: string, value: string) {
  const values = params.get(key)?.split(',')
  return values == null || values.includes(value)
}

/** Sorts by the `sort` key and `order`, newest first without one. */
function sortTransactions(transactions: Transaction[], params: URLSearchParams) {
  const key = params.get('sort')
  const valueOf = key != null && key in SORT_VALUES ? SORT_VALUES[key as TransactionSortKey] : SORT_VALUES.created_at
  const sign = params.get('order') === 'asc' ? 1 : -1

  transactions.sort((a, b) => sign * compare(valueOf(a), valueOf(b)))
}
