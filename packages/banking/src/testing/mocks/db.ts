import type {
    Account,
    Currency,
    ExternalEndpoint,
    OwnEndpoint,
    PaymentFailure,
    PurposeCode,
    Transaction,
    TransactionState,
} from '~/types/api'

const COUNTERPARTIES: ExternalEndpoint[] = [
    { iban: 'DE44 5001 0517 5407 3249 31', kind: 'external', name: 'Blue Fern Studio' },
    { iban: 'NL91 ABNA 0417 1643 00', kind: 'external', name: 'Copperline Logistics' },
    { iban: 'FR14 2004 1010 0505 0001 3M02 606', kind: 'external', name: 'Maple & Main Bakery' },
    { iban: 'GB29 NWBK 6016 1331 9268 19', kind: 'external', name: 'Quarry Street Rentals' },
    { iban: 'IE29 AIBK 9311 5212 3456 78', kind: 'external', name: 'Orbit Cloud Hosting' },
    { iban: 'BE68 5390 0754 7034', kind: 'external', name: 'Tidewater Insurance' },
    { iban: 'ES91 2100 0418 4502 0005 1332', kind: 'external', name: 'Lumen Office Supply' },
    { iban: 'AT61 1904 3002 3457 3201', kind: 'external', name: 'Atlas Payroll' },
    { iban: 'IT60 X054 2811 1010 0000 0123 456', kind: 'external', name: 'Juniper Legal' },
    { iban: 'FI21 1234 5600 0007 85', kind: 'external', name: 'Sparrow Travel' },
]

const PURPOSES: PurposeCode[] = [
    'goods_bought',
    'goods_sold',
    'information_technology',
    'professional',
    'rental',
    'salaries',
    'utility_bill',
]

const PAYMENT_STATES: TransactionState[] = [
    'settled',
    'settled',
    'settled',
    'executed',
    'submitted',
    'held',
    'failed',
]

const INTERNAL_STATES: TransactionState[] = ['settled', 'settled', 'settled', 'booked', 'failed']

const FAILURES: PaymentFailure[] = [
    'insufficient_funds',
    { bank_error: 'Beneficiary account closed' },
    { compliance_error: 'Rejected after sanctions screening' },
]

const HOLD_REASONS = [
    'Sanctions screening match',
    'Unusual amount for this payee',
    'Payee details changed this week',
    'Missing purpose code',
]

const RETURN_REASONS = [
    'Account closed',
    'Beneficiary name does not match',
    'Account number not found',
]

/** US dollars per unit, to derive each pair's FX rate. */
const USD_PER_UNIT: Record<Currency, number> = { EUR: 1.08, GBP: 1.27, USD: 1 }

const DAY = 86_400_000

const ACCOUNTS: Account[] = [
    {
        balance: 4_823_150_00,
        currency: 'EUR',
        iban: 'DE89 3704 0044 0532 0130 00',
        id: 'acc_operating',
        name: 'Operating',
    },
    {
        balance: 1_250_000_00,
        currency: 'EUR',
        iban: 'DE02 1203 0000 0000 2020 51',
        id: 'acc_reserve',
        name: 'Tax reserve',
    },
    {
        balance: 312_480_75,
        currency: 'GBP',
        iban: 'GB33 BUKB 2020 1555 5555 55',
        id: 'acc_uk',
        name: 'UK payroll',
    },
    {
        balance: 96_310_20,
        currency: 'USD',
        iban: 'US64 SVBK US6S 3300 9673 86',
        id: 'acc_us',
        name: 'US vendors',
    },
]

/** In-memory tables the handlers read and write, reset on reload. */
export const db = {
    accounts: ACCOUNTS,
    transactions: seedTransactions(120),
}

/** One of the customer's accounts, as one end of a transaction. */
export function toOwnEndpoint(account: Account): OwnEndpoint {
    return { account_id: account.id, iban: account.iban, kind: 'account', name: account.name }
}

/** A seeded PRNG, so the rows repeat on every load. */
function mulberry32(seed: number) {
    let state = seed
    return () => {
        state = (state + 0x6d2b79f5) | 0
        let t = Math.imul(state ^ (state >>> 15), 1 | state)
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
        return ((t ^ (t >>> 14)) >>> 0) / 4_294_967_296
    }
}

/** Fake transactions of every kind, spread over the last 90 days, newest first. */
function seedTransactions(count: number): Transaction[] {
    const random = mulberry32(42)
    const pick = <T>(items: T[]) => items[Math.floor(random() * items.length)] as T
    const now = Date.now()
    const transactions: Transaction[] = []
    const returnable: Transaction[] = []

    // Oldest first, so a return can point back at an earlier payment.
    for (let index = count - 1; index >= 0; index--) {
        const account = pick(ACCOUNTS)
        const own = toOwnEndpoint(account)
        const money = { amount: Math.round(random() * 500_000) + 500, currency: account.currency }
        // The three newest are still in flight.
        const state = index < 3 ? 'submitted' : pick(PAYMENT_STATES)
        const base = {
            created_at: new Date(now - index * DAY * 0.75 - random() * DAY * 0.5).toISOString(),
            credit: money,
            debit: money,
            failure_reason: state === 'failed' ? pick(FAILURES) : undefined,
            hold_reason: state === 'held' ? pick(HOLD_REASONS) : undefined,
            id: `txn_${(1000 + count - index).toString()}`,
            state,
        }
        const roll = random()
        const partner = ACCOUNTS.find(
            (other) => other.id !== account.id && other.currency === account.currency
        )
        const returned = roll < 0.06 ? returnable.shift() : undefined

        if (returned != null) {
            transactions.push({
                ...base,
                credit: returned.debit,
                debit: returned.debit,
                external_reference: `RTN ${returned.external_reference}`,
                failure_reason: undefined,
                from: returned.to,
                hold_reason: undefined,
                kind: 'return',
                returns: { reason: pick(RETURN_REASONS), transaction_id: returned.id },
                state: 'settled',
                to: returned.from,
            })
        } else if (roll < 0.18 && partner != null) {
            const internalState = index < 3 ? 'created' : pick(INTERNAL_STATES)
            transactions.push({
                ...base,
                external_reference: `Sweep to ${partner.name}`,
                failure_reason: internalState === 'failed' ? pick(FAILURES) : undefined,
                from: own,
                hold_reason: undefined,
                kind: 'internal',
                state: internalState,
                to: toOwnEndpoint(partner),
            })
        } else if (roll < 0.3) {
            const counterpart = pick(
                ACCOUNTS.filter((other) => other.currency !== account.currency)
            )
            const rate = USD_PER_UNIT[account.currency] / USD_PER_UNIT[counterpart.currency]
            transactions.push({
                ...base,
                credit: { amount: Math.round(money.amount * rate), currency: counterpart.currency },
                external_reference: `FX ${account.currency}/${counterpart.currency}`,
                from: own,
                kind: 'fx',
                to: toOwnEndpoint(counterpart),
            })
        } else {
            const counterparty = pick(COUNTERPARTIES)
            const isPaidIn = random() < 0.35
            const transaction: Transaction = isPaidIn
                ? {
                      ...base,
                      external_reference: `INV-${(24_000 + count - index).toString()}`,
                      from: counterparty,
                      kind: 'pay_in',
                      purpose: pick(PURPOSES),
                      to: own,
                  }
                : {
                      ...base,
                      external_reference: `PO-${(24_000 + count - index).toString()}`,
                      fee: { amount: Math.round(random() * 450) + 50, currency: account.currency },
                      from: own,
                      kind: 'pay_out',
                      purpose: pick(PURPOSES),
                      to: counterparty,
                  }
            transactions.push(transaction)
            if (!isPaidIn && state === 'settled' && random() < 0.15) returnable.push(transaction)
        }
    }

    return transactions.reverse()
}
