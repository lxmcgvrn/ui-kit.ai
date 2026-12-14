import { setupWorker } from 'msw/browser'

import { accountsHandlers } from './handlers/accounts'
import { transactionsHandlers } from './handlers/transactions'

export const worker = setupWorker(...accountsHandlers, ...transactionsHandlers)
