import type { ComponentType } from 'react'

import { client } from '@ui-kit.ai/mocks/sdk'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import { expect, test, vi } from 'vitest'
import { page } from 'vitest/browser'

import { ExamplesProviders } from './providers'

interface ExampleModule {
  default: ComponentType
}

// `./<component>/<example>.tsx`: not `providers.tsx`, `palette.ts` or this file.
const examples = import.meta.glob<ExampleModule>('./*/*.tsx')

// Counts mock API requests in flight, so fetching examples show their data.
let requestsInFlight = 0
const { fetch: sendRequest = fetch } = client.getConfig()
client.setConfig({
  fetch: async (...args) => {
    requestsInFlight += 1
    try {
      return await sendRequest(...args)
    } finally {
      requestsInFlight -= 1
    }
  },
})

for (const [path, load] of Object.entries(examples)) {
  const name = path.replace(/^\.\/|\.tsx$/g, '')

  test(name, async () => {
    const { default: Example } = await load()
    // Overlays portal `div`s into `body`. A custom tag keeps the selector unique.
    const container = document.createElement('vrt-example')
    container.dataset.testid = 'example'
    container.style.cssText = 'display: block; width: 640px; padding: 16px;'
    document.body.append(container)

    const root = createRoot(container)
    try {
      flushSync(() => {
        root.render(
          <ExamplesProviders>
            <Example />
          </ExamplesProviders>
        )
      })

      // Effects start the requests on the next task.
      await new Promise((resolve) => setTimeout(resolve))
      await vi.waitFor(
        () => {
          expect(requestsInFlight).toBe(0)
        },
        { timeout: 10_000 }
      )
      await document.fonts.ready
      await expect.element(page.getByTestId('example')).toMatchScreenshot(name)
    } finally {
      root.unmount()
      container.remove()
    }
  })
}
