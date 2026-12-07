export interface Account {
  /** In minor units, e.g. cents. */
  balance: number
  currency: Currency
  iban: string
  id: string
  name: string
}

export type Currency = 'EUR' | 'GBP' | 'USD'

export interface Page<T> {
  items: T[]
  meta: { total: number }
}

export interface Transaction {
  account_id: string
  /** In minor units, always positive: `direction` carries the sign. */
  amount: number
  counterparty: string
  created_at: string
  currency: Currency
  direction: TransactionDirection
  id: string
  reference: string
  state: TransactionState
  type: TransactionType
}

/** How far back a date filter reaches. */
export type TransactionDateRange = 'last-7-days' | 'last-30-days' | 'last-90-days'

export type TransactionDirection = 'credit' | 'debit'

/** Sorts transactions by one field, in either direction. */
export interface TransactionSort {
  column: TransactionSortKey
  direction: 'ascending' | 'descending'
}

export type TransactionSortKey = 'amount' | 'counterparty' | 'created_at' | 'state' | 'type'

export type TransactionState = 'completed' | 'failed' | 'pending'

export type TransactionType = 'card' | 'direct_debit' | 'exchange' | 'transfer'
