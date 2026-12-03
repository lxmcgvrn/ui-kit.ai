import { render, waitFor } from '@testing-library/react'
import { expect, test, vi } from 'vitest'

import { CodeBlock, CodeBlockBody } from '../code-block'
import { CodeInline } from '../code-inline'
import { getHighlighter, highlight } from './highlight'
import { ShikiProvider } from './shiki-provider'

function Streamed({ code, language = 'ts' }: { code: string; language?: string }) {
  return (
    <ShikiProvider>
      <CodeBlock>
        <CodeBlockBody language={language}>{code}</CodeBlockBody>
      </CodeBlock>
    </ShikiProvider>
  )
}
Streamed.displayName = 'Streamed'

/** Token spans carry a color; plain text has none. */
function tokens(container: HTMLElement) {
  return container.querySelectorAll('code span[style]')
}

test('a string child is highlighted once its language loads, keeping its text', async () => {
  const code = 'const greeting = "Hello"\nconsole.log(greeting)'
  const { container } = render(<Streamed code={code} />)

  await waitFor(() => {
    expect(tokens(container).length).toBeGreaterThan(1)
  })
  expect(container.querySelector('code')?.textContent).toBe(code)
})

test('streamed code re-highlights the changed line, not the ones before it', async () => {
  const before = 'const streamed = [\n  1,\n  2,\n  '
  const { container, rerender } = render(<Streamed code={before} />)
  await waitFor(() => {
    expect(tokens(container).length).toBeGreaterThan(1)
  })
  // Each tokenization reads its end state once.
  const tokenizer = vi.spyOn(await getHighlighter(), 'getLastGrammarState')

  rerender(<Streamed code={`${before}3`} />)

  expect(tokenizer).toHaveBeenCalledTimes(1)
  expect(container.querySelector('code')?.textContent).toBe(`${before}3`)
  tokenizer.mockRestore()
})

test('ANSI escape codes become colors, not text', async () => {
  const { container } = render(
    <Streamed
      code={'\u001B[31mfailed\u001B[0m in 2s'}
      language='ansi'
    />
  )

  await waitFor(() => {
    expect(tokens(container).length).toBeGreaterThan(0)
  })
  expect(container.querySelector('code')?.textContent).toBe('failed in 2s')
})

test('highlight() keeps the source text, and unknown languages stay plain', async () => {
  const source = 'const answer = 42'
  const { container } = render(
    <>
      <CodeInline>{await highlight(source, 'ts')}</CodeInline>
      <CodeInline>{await highlight(source, 'not-a-language')}</CodeInline>
    </>
  )
  const [known, unknown] = container.querySelectorAll('code')

  expect(known?.querySelectorAll('span[style]').length).toBeGreaterThan(1)
  expect(known?.textContent).toBe(source)
  expect(unknown?.textContent).toBe(source)
  expect(unknown?.querySelector('span[style]')).toBeNull()
})
