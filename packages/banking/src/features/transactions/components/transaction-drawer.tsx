import type { ReactNode } from 'react'

import {
    ButtonCopy,
    Drawer,
    DrawerCloseButton,
    DrawerContent,
    DrawerHeader,
    DrawerTitle,
    EmptyState,
    Link,
    Skeleton,
} from '@ui-kit.ai/components'
import { useLocation, useNavigate } from 'react-router'

import type { Endpoint, Money, PaymentFailure, PurposeCode, Transaction } from '~/types/api'

import { CurrencyIcon } from '~/components/currency-icons/currency-icon'
import { useTransaction } from '~/features/transactions/api/get-transaction'
import { formatDateTime, formatMoney } from '~/utils/format'

import { TransactionAmount } from './transaction-amount'
import { TRANSACTION_KIND_LABELS, TransactionStateTag } from './transaction-state-tag'

const DETAIL_LABELS = ['External reference', 'Type', 'From', 'To', 'Created at', 'Transaction ID']

const PURPOSE_LABELS: Record<PurposeCode, string> = {
    goods_bought: 'Goods bought',
    goods_sold: 'Goods sold',
    information_technology: 'Information technology',
    none: 'None',
    professional: 'Professional services',
    rental: 'Rental',
    salaries: 'Salaries',
    utility_bill: 'Utility bill',
}

export function TransactionDrawer({ transactionId }: { transactionId: string | undefined }) {
    const navigate = useNavigate()
    const { search } = useLocation()

    const onOpenChange = (isOpen: boolean) => {
        // Keeps the table's filters, which live in the query string.
        if (!isOpen) void navigate(`/transactions${search}`)
    }

    return (
        <Drawer
            isOpen={transactionId != null}
            onOpenChange={onOpenChange}
        >
            <DrawerHeader>
                <DrawerTitle>Transaction details</DrawerTitle>
                <DrawerCloseButton />
            </DrawerHeader>
            <DrawerContent>
                <TransactionDrawerBody transactionId={transactionId} />
            </DrawerContent>
        </Drawer>
    )
}

function Detail({ children, label }: { children: ReactNode; label: string }) {
    return (
        <div className='border-default flex min-h-12 items-center justify-between gap-4 border-b py-2 text-sm'>
            <dt className='text-lo-contrast'>{label}</dt>
            <dd className='text-hi-contrast text-end'>{children}</dd>
        </div>
    )
}

/** A name, after a currency mark when the account is our own, over the whole IBAN. */
function EndpointDetail({ endpoint, money }: { endpoint: Endpoint; money: Money }) {
    return (
        <div className='flex flex-col items-end'>
            <div className='flex items-center gap-2'>
                {endpoint.kind === 'account' ? <CurrencyIcon currency={money.currency} /> : null}
                {endpoint.name}
            </div>
            <span className='text-lo-contrast text-xs tabular-nums'>{endpoint.iban}</span>
        </div>
    )
}

/** A known cause in words, or the error a system gave, after its source. */
function formatFailure(failure: PaymentFailure) {
    if (failure === 'insufficient_funds') return 'Insufficient funds'
    if (failure === 'internal_accounts_differ') return 'The accounts belong to different customers'
    if ('bank_error' in failure) return `Bank: ${failure.bank_error}`
    if ('compliance_error' in failure) return `Compliance: ${failure.compliance_error}`
    return `System: ${failure.system_error}`
}

/** Counterpart units for one unit sent, to four places. */
function formatRate({ credit, debit }: Transaction) {
    return `1 ${debit.currency} = ${(credit.amount / debit.amount).toFixed(4)} ${credit.currency}`
}

function TransactionDetails({ transaction }: { transaction: Transaction }) {
    const {
        created_at,
        credit,
        debit,
        external_reference,
        failure_reason,
        fee,
        from,
        hold_reason,
        id,
        kind,
        purpose,
        returns,
        state,
        to,
    } = transaction
    const getId = () => id

    return (
        <div className='flex flex-col gap-6'>
            <div className='flex flex-col items-start gap-2'>
                <TransactionAmount
                    className='text-3xl font-semibold tabular-nums'
                    transaction={transaction}
                />
                <TransactionStateTag state={state} />
            </div>
            <dl>
                <Detail label='External reference'>{external_reference}</Detail>
                <Detail label='Type'>{TRANSACTION_KIND_LABELS[kind]}</Detail>
                <Detail label='From'>
                    <EndpointDetail
                        endpoint={from}
                        money={debit}
                    />
                </Detail>
                <Detail label='To'>
                    <EndpointDetail
                        endpoint={to}
                        money={credit}
                    />
                </Detail>
                {kind === 'fx' ? (
                    <>
                        <Detail label='Received'>
                            {formatMoney(credit.amount, credit.currency)}
                        </Detail>
                        <Detail label='Rate'>{formatRate(transaction)}</Detail>
                    </>
                ) : null}
                {fee == null ? null : (
                    <Detail label='Fee'>{formatMoney(fee.amount, fee.currency)}</Detail>
                )}
                {purpose == null ? null : (
                    <Detail label='Purpose'>{PURPOSE_LABELS[purpose]}</Detail>
                )}
                {returns == null ? null : (
                    <>
                        <Detail label='Return reason'>{returns.reason}</Detail>
                        <Detail label='Returns'>
                            <Link href={`/transactions/${returns.transaction_id}`}>
                                {returns.transaction_id}
                            </Link>
                        </Detail>
                    </>
                )}
                {hold_reason == null ? null : <Detail label='Hold reason'>{hold_reason}</Detail>}
                {failure_reason == null ? null : (
                    <Detail label='Failure reason'>{formatFailure(failure_reason)}</Detail>
                )}
                <Detail label='Created at'>{formatDateTime(created_at)}</Detail>
                <Detail label='Transaction ID'>
                    <div className='flex items-center gap-1'>
                        {id}
                        <ButtonCopy
                            aria-label='Copy transaction ID'
                            getValue={getId}
                            variant='tertiary'
                        />
                    </div>
                </Detail>
            </dl>
        </div>
    )
}

function TransactionDetailsSkeleton() {
    return (
        <div className='flex flex-col gap-6'>
            <div className='flex flex-col items-start gap-2'>
                <Skeleton className='h-9 w-40' />
                <Skeleton className='h-6 w-20' />
            </div>
            <dl>
                {DETAIL_LABELS.map((label) => (
                    <Detail
                        key={label}
                        label={label}
                    >
                        <Skeleton className='w-32' />
                    </Detail>
                ))}
            </dl>
        </div>
    )
}

function TransactionDrawerBody({ transactionId }: { transactionId: string | undefined }) {
    const { data: transaction, isError } = useTransaction(transactionId)

    if (isError) return <EmptyState title='Transaction not found' />
    if (transaction == null) return <TransactionDetailsSkeleton />
    return <TransactionDetails transaction={transaction} />
}
