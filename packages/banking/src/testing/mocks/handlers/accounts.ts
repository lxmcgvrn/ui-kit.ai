import { delay, http, HttpResponse } from 'msw'

import { db } from '../db'

export const accountsHandlers = [
    http.get('/api/accounts', async () => {
        await delay()
        return HttpResponse.json(db.accounts)
    }),
]
