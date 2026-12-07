import type { FilterValue } from '@ui-kit.ai/components'

import {
  Avatar,
  Button,
  Card,
  Menu,
  MenuItem,
  MenuTrigger,
  NavigationTree,
  NavigationTreeItem,
  Popover,
  RouterProvider,
} from '@ui-kit.ai/components'
import {
  LucideArrowDownLeft,
  LucideArrowLeftRight,
  LucideArrowUpRight,
  LucideChartNoAxesColumn,
  LucideCircleAlert,
  LucideCoins,
  LucideFileText,
  LucideFileUp,
  LucideInbox,
  LucideLandmark,
  LucideList,
  LucideScrollText,
  LucideShieldAlert,
  LucideTrendingUp,
  LucideUndo2,
  LucideWallet,
} from 'lucide-react'
import { Outlet, useHref, useLocation, useNavigate } from 'react-router'

import type { TransactionSort } from '~/types/api'

import { useTransactions } from '~/features/transactions/api/get-transactions'

const HELD_FILTERS: FilterValue[] = [{ id: 'state', values: ['held'] }]

const NEWEST_FIRST: TransactionSort = { column: 'created_at', direction: 'descending' }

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
      <div className='bg-tint/50 flex h-dvh'>
        <aside className='flex w-60 shrink-0 flex-col gap-4 p-3'>
          <div className='text-hi-contrast flex items-center gap-2 px-2 py-1 font-semibold'>
            <LucideLandmark className='size-5' />
            Acme Treasury
          </div>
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

/** Pinned pages, then the treasury and compliance categories, with saved views. */
function SidebarNav() {
  const { pathname, search } = useLocation()
  // Drops a transaction's id, so its view stays current while its drawer is open.
  const selectedRoute = `/${pathname.split('/')[1] ?? ''}${decodeURIComponent(search)}`
  const { data: held } = useTransactions({ filters: HELD_FILTERS, page: 1, pageSize: 1, sort: NEWEST_FIRST })
  const heldCount = held?.meta.total

  return (
    <nav
      aria-label='Main'
      className='-mx-1 min-h-0 flex-1 overflow-y-auto px-1'
    >
      <NavigationTree
        aria-label='Pages'
        defaultExpandedKeys={['treasury', 'transactions', 'compliance']}
        selectedRoute={selectedRoute}
      >
        <NavigationTreeItem
          href='/inbox'
          icon={<LucideInbox />}
          id='inbox'
          title='Inbox'
        />
        <NavigationTreeItem
          href='/analytics'
          icon={<LucideChartNoAxesColumn />}
          id='analytics'
          title='Analytics'
        />
        <NavigationTreeItem
          href='/forecast'
          icon={<LucideTrendingUp />}
          id='forecast'
          title='Cash forecast'
        />
        <NavigationTreeItem
          id='treasury'
          title='Treasury'
          variant='category'
        >
          <NavigationTreeItem
            href='/accounts'
            icon={<LucideWallet />}
            id='accounts'
            title='Accounts'
          />
          <NavigationTreeItem
            icon={<LucideArrowLeftRight />}
            id='transactions'
            title='Transactions'
          >
            <NavigationTreeItem
              href='/transactions'
              icon={<LucideList />}
              id='all-transactions'
              title='All transactions'
            />
            <NavigationTreeItem
              href='/transactions?kind=pay_in'
              icon={<LucideArrowDownLeft />}
              id='incoming'
              title='Incoming'
            />
            <NavigationTreeItem
              href='/transactions?kind=pay_out'
              icon={<LucideArrowUpRight />}
              id='outgoing'
              title='Outgoing'
            />
            <NavigationTreeItem
              href='/transactions?kind=fx'
              icon={<LucideCoins />}
              id='conversions'
              title='Conversions'
            />
          </NavigationTreeItem>
          <NavigationTreeItem
            href='/batch-payments'
            icon={<LucideFileUp />}
            id='batch-payments'
            title='Batch payments'
          />
          <NavigationTreeItem
            href='/statements'
            icon={<LucideFileText />}
            id='statements'
            title='Statements'
          />
        </NavigationTreeItem>
        <NavigationTreeItem
          id='compliance'
          title='Compliance'
          variant='category'
        >
          <NavigationTreeItem
            href='/transactions?state=held'
            icon={<LucideShieldAlert />}
            id='held'
            slotRight={heldCount === 0 ? undefined : heldCount}
            title='Held for review'
          />
          <NavigationTreeItem
            href='/transactions?state=failed'
            icon={<LucideCircleAlert />}
            id='failed'
            title='Failed payments'
          />
          <NavigationTreeItem
            href='/transactions?kind=return'
            icon={<LucideUndo2 />}
            id='returns'
            title='Returns'
          />
          <NavigationTreeItem
            href='/audit-log'
            icon={<LucideScrollText />}
            id='audit-log'
            title='Audit log'
          />
        </NavigationTreeItem>
      </NavigationTree>
    </nav>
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
