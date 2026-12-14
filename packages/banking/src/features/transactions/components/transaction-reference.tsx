import { ButtonCopy, FadeTruncate } from '@ui-kit.ai/components'

/** The reference, with a copy button that shows on row hover. */
export function TransactionReference({ reference }: { reference: string }) {
    const getReference = () => reference

    return (
        <div className='flex min-w-0 items-center gap-1'>
            <FadeTruncate className='text-hi-contrast w-auto tabular-nums'>
                {reference}
            </FadeTruncate>
            <ButtonCopy
                aria-label='Copy reference'
                className='!size-6 opacity-0 transition-opacity group-hover/row:opacity-100 focus-visible:opacity-100'
                getValue={getReference}
                variant='tertiary'
            />
        </div>
    )
}
