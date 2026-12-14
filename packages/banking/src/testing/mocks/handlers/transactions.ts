import { delay, http, HttpResponse } from 'msw'

import type { Page, Transaction, TransactionDatePreset, TransactionSortKey } from '~/types/api'

import { createTransactionInputSchema } from '~/features/transactions/api/create-transaction'
import { getFlow } from '~/features/transactions/lib/get-flow'

import { db, toOwnEndpoint } from '../db'

/** The value each sort key orders by. Money out sorts below money in. */
const SORT_VALUES: Record<TransactionSortKey, (txn: Transaction) => number | string> = {
    amount: (txn) => (getFlow(txn.kind) === 'out' ? -txn.debit.amount : txn.debit.amount),
    created_at: (txn) => txn.created_at,
    external_reference: (txn) => txn.external_reference,
    state: (txn) => txn.state,
}

const HOUR = 3_600_000

const DAY = 24 * HOUR

/** How far back each date preset reaches. */
const DATE_PRESET_SPANS: Record<TransactionDatePreset, number> = {
    'last-30-days': 30 * DAY,
    'last-7-days': 7 * DAY,
    'last-90-days': 90 * DAY,
    'last-day': DAY,
    'last-hour': HOUR,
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
                matchesList(params, 'kind', txn.kind) &&
                matchesDate(params, txn.created_at) &&
                getSearchText(txn).includes(search)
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
        return transaction == null
            ? new HttpResponse(null, { status: 404 })
            : HttpResponse.json(transaction)
    }),

    http.post('/api/transactions', async ({ request }) => {
        await delay(800)
        const parsed = createTransactionInputSchema.safeParse(await request.json())
        if (!parsed.success) return HttpResponse.json(parsed.error.flatten(), { status: 400 })

        const { account_id, amount, beneficiary, external_reference } = parsed.data
        const account = db.accounts.find((acc) => acc.id === account_id)
        if (account == null)
            return HttpResponse.json({ formErrors: ['Unknown account'] }, { status: 400 })

        account.balance -= amount
        const money = { amount, currency: account.currency }
        const transaction: Transaction = {
            created_at: new Date().toISOString(),
            credit: money,
            debit: money,
            external_reference,
            from: toOwnEndpoint(account),
            id: `txn_${(1001 + db.transactions.length).toString()}`,
            kind: 'pay_out',
            purpose: 'none',
            state: 'created',
            to: { iban: beneficiary.iban, kind: 'external', name: beneficiary.name },
        }
        db.transactions.unshift(transaction)
        return HttpResponse.json(transaction, { status: 201 })
    }),
]

function compare(a: number | string, b: number | string) {
    if (typeof a === 'number' && typeof b === 'number') return a - b
    return String(a).localeCompare(String(b))
}

/** The reference and the names at both ends, in lower case. */
function getSearchText(txn: Transaction) {
    return [txn.external_reference, txn.from.name, txn.to.name].join(' ').toLowerCase()
}

/** Matches a `date` preset, or a custom `start..end` range of days. */
function matchesDate(params: URLSearchParams, createdAt: string) {
    const date = params.get('date')
    const created = Date.parse(createdAt)
    if (date == null) return true
    if (date in DATE_PRESET_SPANS)
        return created >= Date.now() - DATE_PRESET_SPANS[date as TransactionDatePreset]

    const [start = '', end = ''] = date.split('..')
    // `end` is a whole day, so the range runs to the start of the next.
    return created >= Date.parse(start) && created < Date.parse(end) + DAY
}

/** Matches any of the comma-separated `key` values; no param matches all. */
function matchesList(params: URLSearchParams, key: string, value: string) {
    const values = params.get(key)?.split(',')
    return values == null || values.includes(value)
}

/** Sorts by the `sort` key and `order`, newest first without one. */
function sortTransactions(transactions: Transaction[], params: URLSearchParams) {
    const key = params.get('sort')
    const valueOf =
        key != null && key in SORT_VALUES
            ? SORT_VALUES[key as TransactionSortKey]
            : SORT_VALUES.created_at
    const sign = params.get('order') === 'asc' ? 1 : -1

    transactions.sort((a, b) => sign * compare(valueOf(a), valueOf(b)))
}
