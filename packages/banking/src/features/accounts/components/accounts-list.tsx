import {
    Button,
    ButtonCopy,
    Card,
    CardBody,
    CardDescription,
    CardHeader,
    CardTitle,
    EmptyState,
    Skeleton,
} from '@ui-kit.ai/components'
import { CircleAlertIcon } from 'lucide-react'

import type { Account } from '~/types/api'

import { useAccounts } from '~/features/accounts/api/get-accounts'
import { formatMoney } from '~/utils/format'

export function AccountsList() {
    const { data, isError, refetch } = useAccounts()

    const retry = () => void refetch()

    if (isError) {
        return (
            <EmptyState
                actions={[
                    <Button
                        key='retry'
                        onPress={retry}
                        variant='primary'
                    >
                        Try again
                    </Button>,
                ]}
                body='We could not load your accounts.'
                icon={<CircleAlertIcon />}
                title='Something went wrong'
            />
        )
    }

    return (
        <div className='grid gap-4 sm:grid-cols-2 xl:grid-cols-4'>
            {data
                ? data.map((account) => (
                      <AccountCard
                          account={account}
                          key={account.id}
                      />
                  ))
                : [1, 2, 3, 4].map((n) => <AccountCardSkeleton key={n} />)}
        </div>
    )
}

function AccountCard({ account }: { account: Account }) {
    const getIban = () => account.iban

    return (
        <Card>
            <CardHeader>
                <CardTitle>{account.name}</CardTitle>
                <CardDescription>{account.currency}</CardDescription>
            </CardHeader>
            <CardBody className='flex flex-col gap-2'>
                <div className='text-hi-contrast text-2xl'>
                    {formatMoney(account.balance, account.currency)}
                </div>
                <div className='text-lo-contrast flex items-center justify-between gap-2 text-xs'>
                    {account.iban}
                    <ButtonCopy
                        aria-label='Copy IBAN'
                        getValue={getIban}
                        variant='secondary'
                    />
                </div>
            </CardBody>
        </Card>
    )
}

function AccountCardSkeleton() {
    return (
        <Card>
            <CardHeader>
                <Skeleton className='h-6 w-1/2' />
            </CardHeader>
            <CardBody className='flex flex-col gap-2'>
                <Skeleton className='h-8 w-2/3' />
                <Skeleton className='h-4 w-full' />
            </CardBody>
        </Card>
    )
}
