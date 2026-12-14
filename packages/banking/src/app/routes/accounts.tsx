import { Heading } from '@ui-kit.ai/components'

import { AccountsList } from '~/features/accounts/components/accounts-list'

export function AccountsRoute() {
    // The card clips its content, so the page scrolls inside it.
    return (
        <div className='min-h-0 flex-1 overflow-y-auto px-6 py-4'>
            <Heading level={1}>Accounts</Heading>
            <AccountsList />
        </div>
    )
}
