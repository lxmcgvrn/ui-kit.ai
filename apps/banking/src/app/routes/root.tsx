import { Avatar, Button, Card, ListBox, ListBoxItem, Menu, MenuItem, MenuTrigger, Popover, RouterProvider } from '@ui-kit.ai/components'
import { LucideArrowLeftRight, LucideLandmark, LucideWallet } from 'lucide-react'
import { Outlet, useHref, useLocation, useNavigate } from 'react-router'

import { CreateTransactionDialog } from '~/features/transactions/components/create-transaction-dialog'

/** The app shell: sidebar and the current page. */
export function RootRoute() {
  const routerNavigate = useNavigate()
  const navigate = (path: string) => {
    void routerNavigate(path)
  }

  return (
    <RouterProvider
      navigate={navigate}
      useHref={useHref}
    >
      <div className='bg-tint flex h-dvh'>
        <aside className='flex w-60 shrink-0 flex-col gap-4 p-3'>
          <div className='text-hi-contrast flex items-center gap-2 px-2 py-1 font-semibold'>
            <LucideLandmark className='size-5' />
            Acme Treasury
          </div>
          <CreateTransactionDialog />
          <SidebarNav />
          <UserMenu />
        </aside>
        <main className='flex min-w-0 flex-1 flex-col p-2'>
          <Card className='flex min-h-0 flex-1 flex-col'>
            <Outlet />
          </Card>
        </main>
      </div>
    </RouterProvider>
  )
}

function SidebarNav() {
  const { pathname } = useLocation()

  return (
    <ListBox
      aria-label='Main'
      disallowEmptySelection
      selectedKeys={[pathname.split('/')[1] ?? '']}
      selectionMode='single'
    >
      <ListBoxItem
        href='/transactions'
        icon={<LucideArrowLeftRight />}
        id='transactions'
      >
        Transactions
      </ListBoxItem>
      <ListBoxItem
        href='/accounts'
        icon={<LucideWallet />}
        id='accounts'
      >
        Accounts
      </ListBoxItem>
    </ListBox>
  )
}

function UserMenu() {
  return (
    <MenuTrigger>
      <Button
        className='mt-auto justify-start'
        slotLeft={
          <Avatar
            className='size-6 text-xs'
            name='Jordan Lee'
          />
        }
        variant='tertiary'
      >
        Jordan Lee
      </Button>
      <Popover placement='top start'>
        <Menu>
          <MenuItem id='profile'>Profile</MenuItem>
          <MenuItem id='sign-out'>Sign out</MenuItem>
        </Menu>
      </Popover>
    </MenuTrigger>
  )
}
