import type { Currency, TransactionDirection } from '~/types/api'

/** Day first, with a 24-hour time: "07/12/26, 14:05". */
const dateTime = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  hour: '2-digit',
  hourCycle: 'h23',
  minute: '2-digit',
  month: '2-digit',
  year: '2-digit',
})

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
