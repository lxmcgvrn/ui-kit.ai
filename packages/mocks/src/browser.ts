let started: Promise<void> | undefined

/** Starts the mock service worker once, and resolves when it answers. */
export function startMockApi({ serviceWorkerUrl }: { serviceWorkerUrl: string }): Promise<void> {
  started ??= (async () => {
    const [{ setupWorker }, { handlers }] = await Promise.all([import('msw/browser'), import('./handlers')])

    await setupWorker(...handlers).start({
      onUnhandledRequest: 'bypass',
      quiet: true,
      serviceWorker: { url: serviceWorkerUrl },
    })
  })().catch((error: unknown) => {
    // Forget a failed start, so the next call tries again.
    started = undefined
    throw error
  })

  return started
}
