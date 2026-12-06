import { Button, Heading } from '@ui-kit.ai/components'
import { EllipsisIcon, PlusIcon } from 'lucide-react'
import { useParams } from 'react-router'

import { TransactionDrawer } from '~/features/transactions/components/transaction-drawer'
import { TransactionsTable } from '~/features/transactions/components/transactions-table'

export function TransactionsRoute() {
  const { transactionId } = useParams()

  return (
    <>
      <div className='mt-4 flex justify-between px-6'>
        <Heading
          className='text-2xl'
          level={1}
        >
          Transactions
        </Heading>

        <div className='flex items-center gap-2'>
          <Button
            aria-label='More actions'
            isIcon
            variant='secondary'
          >
            <EllipsisIcon />
          </Button>
          <Button>
            <PlusIcon />
            New Transaction
          </Button>
        </div>
      </div>
      <TransactionsTable />
      <TransactionDrawer transactionId={transactionId} />
    </>
  )
}
