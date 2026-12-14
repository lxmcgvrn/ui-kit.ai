import type { FilterValue } from '@ui-kit.ai/components'

import {
    Avatar,
    Button,
    Card,
    Menu,
    MenuTrigger,
    NavigationTree,
    type NavigationTreeItemSchema,
    Popover,
    RouterProvider,
} from '@ui-kit.ai/components'
import {
    ArrowDownLeftIcon,
    ArrowLeftRightIcon,
    ArrowUpRightIcon,
    ChartNoAxesColumnIcon,
    CircleAlertIcon,
    CoinsIcon,
    FileTextIcon,
    FileUpIcon,
    InboxIcon,
    LandmarkIcon,
    ListIcon,
    ScrollTextIcon,
    ShieldAlertIcon,
    TrendingUpIcon,
    Undo2Icon,
    WalletIcon,
} from 'lucide-react'
import { useMemo } from 'react'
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
            <div className='flex h-dvh'>
                <aside className='flex w-60 shrink-0 flex-col gap-4 p-3'>
                    <div className='text-hi-contrast flex items-center gap-2 px-2 py-1 font-semibold'>
                        <LandmarkIcon className='size-5' />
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

/** Decodes a URL part, or keeps it as is when malformed, e.g. a stray `%`. */
function safeDecode(value: string) {
    try {
        return decodeURIComponent(value)
    } catch {
        return value
    }
}

/** Pinned pages, then the treasury and compliance categories, with saved views. */
function SidebarNav() {
    const { pathname, search } = useLocation()
    // Drops a transaction's id, so its view stays current while its drawer is open.
    const selectedRoute = `/${pathname.split('/')[1] ?? ''}${safeDecode(search)}`
    const { data: held } = useTransactions({
        filters: HELD_FILTERS,
        page: 1,
        pageSize: 1,
        sort: NEWEST_FIRST,
    })
    const heldCount = held?.meta.total

    const items = useMemo<NavigationTreeItemSchema[]>(
        () => [
            { href: '/inbox', icon: <InboxIcon />, id: 'inbox', textValue: 'Inbox' },
            {
                href: '/analytics',
                icon: <ChartNoAxesColumnIcon />,
                id: 'analytics',
                textValue: 'Analytics',
            },
            {
                href: '/forecast',
                icon: <TrendingUpIcon />,
                id: 'forecast',
                textValue: 'Cash forecast',
            },
            {
                id: 'treasury',
                items: [
                    {
                        href: '/accounts',
                        icon: <WalletIcon />,
                        id: 'accounts',
                        textValue: 'Accounts',
                    },
                    {
                        icon: <ArrowLeftRightIcon />,
                        id: 'transactions',
                        items: [
                            {
                                href: '/transactions',
                                icon: <ListIcon />,
                                id: 'all-transactions',
                                textValue: 'All transactions',
                            },
                            {
                                href: '/transactions?kind=pay_in',
                                icon: <ArrowDownLeftIcon />,
                                id: 'incoming',
                                textValue: 'Incoming',
                            },
                            {
                                href: '/transactions?kind=pay_out',
                                icon: <ArrowUpRightIcon />,
                                id: 'outgoing',
                                textValue: 'Outgoing',
                            },
                            {
                                href: '/transactions?kind=fx',
                                icon: <CoinsIcon />,
                                id: 'conversions',
                                textValue: 'Conversions',
                            },
                        ],
                        textValue: 'Transactions',
                    },
                    {
                        href: '/batch-payments',
                        icon: <FileUpIcon />,
                        id: 'batch-payments',
                        textValue: 'Batch payments',
                    },
                    {
                        href: '/statements',
                        icon: <FileTextIcon />,
                        id: 'statements',
                        textValue: 'Statements',
                    },
                ],
                textValue: 'Treasury',
                variant: 'category',
            },
            {
                id: 'compliance',
                items: [
                    {
                        href: '/transactions?state=held',
                        icon: <ShieldAlertIcon />,
                        id: 'held',
                        slotRight: heldCount === 0 ? undefined : heldCount,
                        textValue: 'Held for review',
                    },
                    {
                        href: '/transactions?state=failed',
                        icon: <CircleAlertIcon />,
                        id: 'failed',
                        textValue: 'Failed payments',
                    },
                    {
                        href: '/transactions?kind=return',
                        icon: <Undo2Icon />,
                        id: 'returns',
                        textValue: 'Returns',
                    },
                    {
                        href: '/audit-log',
                        icon: <ScrollTextIcon />,
                        id: 'audit-log',
                        textValue: 'Audit log',
                    },
                ],
                textValue: 'Compliance',
                variant: 'category',
            },
        ],
        [heldCount]
    )

    return (
        <nav
            aria-label='Main'
            className='-mx-1 min-h-0 flex-1 overflow-y-auto px-1'
        >
            <NavigationTree
                aria-label='Pages'
                defaultExpandedKeys={['treasury', 'transactions', 'compliance']}
                items={items}
                selectedRoute={selectedRoute}
            />
        </nav>
    )
}

const USER_MENU_ITEMS = [
    { id: 'profile', textValue: 'Profile' },
    { id: 'sign-out', textValue: 'Sign out' },
]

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
                <Menu items={USER_MENU_ITEMS} />
            </Popover>
        </MenuTrigger>
    )
}
