import { createBrowserRouter, Navigate, RouterProvider } from 'react-router'

import { AccountsRoute } from './routes/accounts'
import { NotFoundRoute } from './routes/not-found'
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
      { element: <NotFoundRoute />, path: '*' },
    ],
    element: <RootRoute />,
  },
])

export function AppRouter() {
  return <RouterProvider router={router} />
}
