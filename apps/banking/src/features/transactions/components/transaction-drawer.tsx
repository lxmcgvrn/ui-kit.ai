import type { ReactNode } from 'react'

import {
  ButtonCopy,
  Drawer,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  EmptyState,
  Skeleton,
} from '@ui-kit.ai/components'
import { useNavigate } from 'react-router'

import type { Transaction } from '~/types/api'

import { useAccounts } from '~/features/accounts/api/get-accounts'
import { useTransaction } from '~/features/transactions/api/get-transaction'
import { formatDateTime, formatMoney } from '~/utils/format'

import { TRANSACTION_TYPE_LABELS, TransactionStateTag } from './transaction-state-tag'

const DETAIL_LABELS = ['Reference', 'Counterparty', 'Account', 'Type', 'Created', 'Transaction ID']

export function TransactionDrawer({ transactionId }: { transactionId: string | undefined }) {
  const navigate = useNavigate()

  const onOpenChange = (isOpen: boolean) => {
    if (!isOpen) void navigate('/transactions')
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

function TransactionDetails({ transaction }: { transaction: Transaction }) {
  const { data: accounts } = useAccounts()
  const account = accounts?.find((acc) => acc.id === transaction.account_id)

  const getId = () => transaction.id

  return (
    <div className='flex flex-col gap-6'>
      <div className='flex flex-col items-start gap-2'>
        <div className='text-hi-contrast text-3xl font-semibold'>
          {formatMoney(transaction.amount, transaction.currency, transaction.direction)}
        </div>
        <TransactionStateTag state={transaction.state} />
      </div>
      <dl>
        <Detail label='Reference'>{transaction.reference}</Detail>
        <Detail label='Counterparty'>{transaction.counterparty}</Detail>
        <Detail label='Account'>{account == null ? <Skeleton className='w-24' /> : account.name}</Detail>
        <Detail label='Type'>{TRANSACTION_TYPE_LABELS[transaction.type]}</Detail>
        <Detail label='Created'>{formatDateTime(transaction.created_at)}</Detail>
        <Detail label='Transaction ID'>
          <div className='flex items-center gap-1'>
            {transaction.id}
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
