import type { Currency, TransactionDateRange } from '~/types/api'

/** A 24-hour time: "14:05". */
const time = new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    hourCycle: 'h23',
    minute: '2-digit',
})

/** Day first: "07/12/26". */
const date = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: '2-digit', year: '2-digit' })

/** Day and short month: "06 Dec". */
const day = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short' })

/** Read in UTC, so an ISO date with no time never shifts a day. */
const isoDate = new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: '2-digit',
    timeZone: 'UTC',
    year: '2-digit',
})

/** Both ends of an inclusive range of ISO dates: "01/11/26 – 30/11/26". */
export function formatDateRange(range: TransactionDateRange) {
    return isoDate.formatRange(new Date(range.start), new Date(range.end))
}

/** The time, then the day: "14:05, 07/12/26". */
export function formatDateTime(iso: string) {
    const value = new Date(iso)
    return `${time.format(value)}, ${date.format(value)}`
}

/** The day and month, with no year: "06 Dec". */
export function formatDay(iso: string) {
    return day.format(new Date(iso))
}

/** Formats minor units as money; pass `flow` to sign it. */
export function formatMoney(amount: number, currency: Currency, flow?: 'in' | 'out') {
    const signed = flow === 'out' ? -amount : amount
    return new Intl.NumberFormat('en-US', {
        currency,
        signDisplay: flow == null ? 'auto' : 'always',
        style: 'currency',
    }).format(signed / 100)
}

/** A 24-hour time: "20:30". */
export function formatTime(iso: string) {
    return time.format(new Date(iso))
}

/** Country, check digits and the last four: "GB29 •••• 6819". */
export function maskIban(iban: string) {
    const compact = iban.replaceAll(' ', '')
    return `${compact.slice(0, 4)} •••• ${compact.slice(-4)}`
}
