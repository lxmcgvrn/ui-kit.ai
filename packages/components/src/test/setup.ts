import { afterEach, beforeEach, expect, vi } from 'vitest'
import { userEvent } from 'vitest/browser'

// Reset focus & hover for every browser test.
beforeEach(async () => {
    window.focus()
    await userEvent.unhover(document.body)
})

// Fail any test that logs an error or a warning, as React does for a missing `key`.
beforeEach(() => {
    vi.spyOn(console, 'error')
    vi.spyOn(console, 'warn')
})

afterEach(() => {
    expect(console.error).not.toHaveBeenCalled()
    expect(console.warn).not.toHaveBeenCalled()
})
