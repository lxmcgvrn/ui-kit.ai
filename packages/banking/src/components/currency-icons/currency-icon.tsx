import type { ComponentProps } from 'react'

import type { Currency } from '~/types/api'

const CURRENCY_SYMBOLS: Record<Currency, string> = {
    EUR: '€',
    GBP: '£',
    USD: '$',
}

interface CurrencyIconProps extends ComponentProps<'span'> {
    currency: Currency
}

/** The currency's symbol on a muted disc, sized like an icon. */
export function CurrencyIcon({ className, currency, ...props }: CurrencyIconProps) {
    return (
        <span
            {...props}
            className={toClassName(className)}
        >
            {CURRENCY_SYMBOLS[currency]}
        </span>
    )
}

function toClassName(className: string | undefined) {
    const base =
        'bg-tint text-lo-contrast flex size-4 shrink-0 items-center justify-center rounded-full text-xs leading-none'
    return className == null ? base : `${base} ${className}`
}
