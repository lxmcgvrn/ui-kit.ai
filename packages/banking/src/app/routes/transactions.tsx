import { Button, Heading } from '@ui-kit.ai/components'
import { ArrowDownToLineIcon, EllipsisIcon } from 'lucide-react'
import { useParams } from 'react-router'

import { CreateTransactionDialog } from '~/features/transactions/components/create-transaction-dialog'
import { TransactionDrawer } from '~/features/transactions/components/transaction-drawer'
import { TransactionsTable } from '~/features/transactions/components/transactions-table'

export function TransactionsRoute() {
    const { transactionId } = useParams()

    return (
        <>
            <div className='mt-4 flex items-center justify-between px-6'>
                <Heading
                    className='mb-0 text-2xl'
                    level={1}
                >
                    Transactions
                </Heading>

                <div className='flex items-center gap-2'>
                    <Button
                        aria-label='More actions'
                        isIcon
                        variant='tertiary'
                    >
                        <EllipsisIcon />
                    </Button>
                    <Button
                        slotLeft={<ArrowDownToLineIcon />}
                        variant='secondary'
                    >
                        Report
                    </Button>
                    <CreateTransactionDialog />
                </div>
            </div>
            <TransactionsTable />
            <TransactionDrawer transactionId={transactionId} />
        </>
    )
}
