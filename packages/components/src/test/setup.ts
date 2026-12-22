import { beforeEach } from 'vitest'
import { userEvent } from 'vitest/browser'

// Reset focus & hover for every browser test.
beforeEach(async () => {
    window.focus()
    await userEvent.unhover(document.body)
})
