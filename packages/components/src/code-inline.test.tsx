import { render, waitFor } from '@testing-library/react'
import { expect, test, vi } from 'vitest'

import { CodeInline } from './code-inline'
import { ShikiProvider } from './shiki'

test('a snippet over two lines keeps the break between them', () => {
  const { container } = render(<CodeInline>{'git add .\ngit commit'}</CodeInline>)

  expect(container.textContent).toBe('git add .\ngit commit')
})

test('a highlighted snippet over two lines renders each line once', async () => {
  const consoleError = vi.spyOn(console, 'error')
  const { container } = render(
    <ShikiProvider>
      <CodeInline language='sh'>{'git add .\ngit commit'}</CodeInline>
    </ShikiProvider>
  )

  await waitFor(() => {
    expect(container.querySelectorAll('span[style]').length).toBeGreaterThan(1)
  })
  expect(container.textContent).toBe('git add .\ngit commit')
  expect(consoleError).not.toHaveBeenCalled()
  consoleError.mockRestore()
})
