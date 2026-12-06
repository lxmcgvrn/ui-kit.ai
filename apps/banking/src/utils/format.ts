import type { Currency, TransactionDirection } from '~/types/api'

const dateTime = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeStyle: 'short' })

export function formatDateTime(iso: string) {
  return dateTime.format(new Date(iso))
}

/** Formats minor units as money; pass `direction` to sign it. */
export function formatMoney(amount: number, currency: Currency, direction?: TransactionDirection) {
  const signed = direction === 'debit' ? -amount : amount
  return new Intl.NumberFormat('en-US', {
    currency,
    signDisplay: direction == null ? 'auto' : 'always',
    style: 'currency',
  }).format(signed / 100)
}
