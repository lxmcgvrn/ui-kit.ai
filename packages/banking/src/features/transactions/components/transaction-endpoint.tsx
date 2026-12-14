import { FadeTruncate, Tag } from '@ui-kit.ai/components'

import type { Endpoint, Money } from '~/types/api'

import { CurrencyIcon } from '~/components/currency-icons/currency-icon'
import { maskIban } from '~/utils/format'

interface TransactionEndpointProps {
    endpoint: Endpoint
    /** What left or reached this end, whose currency an own account's chip shows. */
    money: Money
}

/** Our account as a chip, or theirs as name and IBAN, fading once it overflows. */
export function TransactionEndpoint({ endpoint, money }: TransactionEndpointProps) {
    return (
        <FadeTruncate className='text-hi-contrast'>
            {endpoint.kind === 'account' ? (
                <Tag
                    // A size up from a slot icon, so it sits 2px nearer the edge to stay concentric.
                    className='[&:has([data-slot=slot-left])]:pl-0.5'
                    size='sm'
                    slotLeft={<CurrencyIcon currency={money.currency} />}
                >
                    {endpoint.name}
                </Tag>
            ) : (
                <>
                    {endpoint.name}
                    <span className='ms-2 text-xs tabular-nums'>{maskIban(endpoint.iban)}</span>
                </>
            )}
        </FadeTruncate>
    )
}
