export interface Account {
    /** In minor units, e.g. cents. */
    balance: number
    currency: Currency
    iban: string
    id: string
    name: string
}

export type Currency = 'EUR' | 'GBP' | 'USD'

/** One end of a transaction: one of the customer's accounts, or anyone else's. */
export type Endpoint = ExternalEndpoint | OwnEndpoint

/** An account at another bank, which the customer pays or takes money from. */
export interface ExternalEndpoint {
    iban: string
    kind: 'external'
    name: string
}

/** An amount in one currency. */
export interface Money {
    /** In minor units, always positive. */
    amount: number
    currency: Currency
}

/** One of the customer's own accounts. */
export interface OwnEndpoint {
    account_id: string
    iban: string
    kind: 'account'
    name: string
}

export interface Page<T> {
    items: T[]
    meta: { total: number }
}

/** Why a payment failed: a known cause, or the error a system gave. */
export type PaymentFailure =
    | 'insufficient_funds'
    | 'internal_accounts_differ'
    | { bank_error: string }
    | { compliance_error: string }
    | { system_error: string }

/** What a payment is for, as the payer declares it. */
export type PurposeCode =
    | 'goods_bought'
    | 'goods_sold'
    | 'information_technology'
    | 'none'
    | 'professional'
    | 'rental'
    | 'salaries'
    | 'utility_bill'

/** Money that moved from one account to another. */
export interface Transaction {
    created_at: string
    /** What reached `to`. It differs from `debit` for a conversion. */
    credit: Money
    /** What left `from`. */
    debit: Money
    /** The payer's own reference, e.g. an invoice number. */
    external_reference: string
    failure_reason?: PaymentFailure
    /** Charged on top of `debit`, for a payment out. */
    fee?: Money
    from: Endpoint
    /** Why compliance paused it, while `held`. */
    hold_reason?: string
    id: string
    kind: TransactionKind
    /** Declared on a payment in or out. */
    purpose?: PurposeCode
    /** On a return: the payment it sends back, and why the bank refused it. */
    returns?: { reason: string; transaction_id: string }
    state: TransactionState
    to: Endpoint
}

/** A preset the date filter offers, counted back from now. */
export type TransactionDatePreset =
    | 'last-7-days'
    | 'last-30-days'
    | 'last-90-days'
    | 'last-day'
    | 'last-hour'

/** Inclusive ISO dates, `YYYY-MM-DD`, that a custom date filter spans. */
export interface TransactionDateRange {
    end: string
    start: string
}

/** Paid in, paid out, moved between own accounts, converted, or sent back. */
export type TransactionKind = 'fx' | 'internal' | 'pay_in' | 'pay_out' | 'return'

/** Sorts transactions by one field, in either direction. */
export interface TransactionSort {
    column: TransactionSortKey
    direction: 'ascending' | 'descending'
}

export type TransactionSortKey = 'amount' | 'created_at' | 'external_reference' | 'state'

export type TransactionState =
    | 'booked'
    | 'created'
    | 'executed'
    | 'failed'
    | 'held'
    | 'settled'
    | 'submitted'
