import type { Account, Transaction, TransactionState, TransactionType } from '~/types/api'

const COUNTERPARTIES = [
  'Blue Fern Studio',
  'Copperline Logistics',
  'Maple & Main Bakery',
  'Quarry Street Rentals',
  'Orbit Cloud Hosting',
  'Tidewater Insurance',
  'Lumen Office Supply',
  'Atlas Payroll',
  'Juniper Legal',
  'Sparrow Travel',
]

const TYPES: TransactionType[] = ['card', 'card', 'transfer', 'transfer', 'direct_debit', 'exchange']

const STATES: TransactionState[] = ['completed', 'completed', 'completed', 'completed', 'pending', 'failed']

const DAY = 86_400_000

const ACCOUNTS: Account[] = [
  { balance: 4_823_150_00, currency: 'EUR', iban: 'DE89 3704 0044 0532 0130 00', id: 'acc_operating', name: 'Operating' },
  { balance: 1_250_000_00, currency: 'EUR', iban: 'DE02 1203 0000 0000 2020 51', id: 'acc_reserve', name: 'Tax reserve' },
  { balance: 312_480_75, currency: 'GBP', iban: 'GB33 BUKB 2020 1555 5555 55', id: 'acc_uk', name: 'UK payroll' },
  { balance: 96_310_20, currency: 'USD', iban: 'US64 SVBK US6S 3300 9673 86', id: 'acc_us', name: 'US vendors' },
]

/** In-memory tables the handlers read and write, reset on reload. */
export const db = {
  accounts: ACCOUNTS,
  transactions: seedTransactions(120),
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

/** Fake transactions spread over the last 90 days. */
function seedTransactions(count: number): Transaction[] {
  const random = mulberry32(42)
  const pick = <T>(items: T[]) => items[Math.floor(random() * items.length)] as T
  const now = Date.now()

  return Array.from({ length: count }, (_, index) => {
    const account = pick(ACCOUNTS)
    const counterparty = pick(COUNTERPARTIES)
    const direction = random() < 0.3 ? 'credit' : 'debit'
    return {
      account_id: account.id,
      amount: Math.round(random() * 500_000) + 500,
      counterparty,
      created_at: new Date(now - index * DAY * 0.75 - random() * DAY * 0.5).toISOString(),
      currency: account.currency,
      direction,
      id: `txn_${(1000 + count - index).toString()}`,
      reference: `${direction === 'credit' ? 'INV' : 'PO'}-${(24_000 + count - index).toString()} ${counterparty}`,
      state: index < 3 ? 'pending' : pick(STATES),
      type: pick(TYPES),
    }
  })
}
