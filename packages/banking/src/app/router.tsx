import { createBrowserRouter, Navigate, RouterProvider } from 'react-router'

import { AccountsRoute } from './routes/accounts'
import { NotFoundRoute } from './routes/not-found'
import { PlaceholderRoute } from './routes/placeholder'
import { RootRoute } from './routes/root'
import { TransactionsRoute } from './routes/transactions'

const router = createBrowserRouter([
    {
        children: [
            {
                element: (
                    <Navigate
                        replace
                        to='/transactions'
                    />
                ),
                index: true,
            },
            { element: <TransactionsRoute />, path: 'transactions/:transactionId?' },
            { element: <AccountsRoute />, path: 'accounts' },
            { element: <PlaceholderRoute title='Inbox' />, path: 'inbox' },
            { element: <PlaceholderRoute title='Analytics' />, path: 'analytics' },
            { element: <PlaceholderRoute title='Cash forecast' />, path: 'forecast' },
            { element: <PlaceholderRoute title='Batch payments' />, path: 'batch-payments' },
            { element: <PlaceholderRoute title='Statements' />, path: 'statements' },
            { element: <PlaceholderRoute title='Audit log' />, path: 'audit-log' },
            { element: <NotFoundRoute />, path: '*' },
        ],
        element: <RootRoute />,
    },
])

export function AppRouter() {
    return <RouterProvider router={router} />
}
