import { Heading } from '@ui-kit.ai/components'

import { AccountsList } from '~/features/accounts/components/accounts-list'

export function AccountsRoute() {
  return (
    <>
      <Heading level={1}>Accounts</Heading>
      <AccountsList />
    </>
  )
}
