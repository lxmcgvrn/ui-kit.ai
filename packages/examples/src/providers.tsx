'use client'

import type { ReactNode } from 'react'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ShikiProvider } from '@ui-kit.ai/components/shiki'
import { startMockApi } from '@ui-kit.ai/mocks/browser'
import { client } from '@ui-kit.ai/mocks/sdk'
import { useState } from 'react'

// The mock worker starts on the first request. Re-run `msw init` on upgrade.
client.setConfig({
  fetch: async (input, init) => {
    await startMockApi({ serviceWorkerUrl: '/mockServiceWorker.js' })
    return fetch(input, init)
  },
})

/** What an example needs around it: a query cache and the highlighter. */
export function ExamplesProviders({ children }: { children: ReactNode }) {
  return (
    <QueryProvider>
      <ShikiProvider>{children}</ShikiProvider>
    </QueryProvider>
  )
}

/** Gives every demo one React Query cache, the way an app would. */
export function QueryProvider({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient())

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
}
