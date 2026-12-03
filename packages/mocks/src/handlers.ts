import { listStocksHandler } from './api/stocks'

/** Every mock API handler, for `setupWorker` and `setupServer`. */
export const handlers = [listStocksHandler]
