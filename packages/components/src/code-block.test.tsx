import { render, screen } from '@testing-library/react'
import { userEvent } from '@vitest/browser/context'
import { Fragment } from 'react'
import { expect, test, vi } from 'vitest'

import { CodeBlock, CodeBlockBody, CodeBlockCopyButton, CodeBlockLine } from './code-block'

test('copying leaves out line numbers and diff markers, and keeps blank lines', async () => {
  const writeText = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue()
  render(
    <CodeBlock>
      <CodeBlockCopyButton />
      <CodeBlockBody
        lineNumbers
        startLine={9}
      >
        <CodeBlockLine>const a = 1</CodeBlockLine>
        <CodeBlockLine />
        <CodeBlockLine variant='removed'>const b = 2</CodeBlockLine>
        <CodeBlockLine variant='added'>const b = 3</CodeBlockLine>
      </CodeBlockBody>
    </CodeBlock>
  )

  await userEvent.click(screen.getByRole('button', { name: 'Copy code' }))

  expect(writeText).toHaveBeenCalledWith('const a = 1\n\nconst b = 2\nconst b = 3')
})

test('fragments of tokens become lines, and a component that renders a line is not wrapped again', () => {
  function Highlighted({ children }: { children: string }) {
    return <CodeBlockLine variant='highlighted'>{children}</CodeBlockLine>
  }
  Highlighted.displayName = 'Highlighted'

  const { container } = render(
    <CodeBlockBody>
      {[
        <Fragment key='tokens'>
          <span>const</span> a = 1
        </Fragment>,
        <Highlighted key='own'>const b = 2</Highlighted>,
      ]}
    </CodeBlockBody>
  )

  expect([...container.querySelectorAll('[data-variant]')].map((line) => line.textContent)).toEqual(['const a = 1', 'const b = 2'])
})

test('a string child copies as written, and the copy is announced', async () => {
  const writeText = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue()
  const source = 'first\n\n  indented\nlast'
  render(
    <CodeBlock>
      <CodeBlockCopyButton />
      <CodeBlockBody>{source}</CodeBlockBody>
    </CodeBlock>
  )

  await userEvent.click(screen.getByRole('button', { name: 'Copy code' }))

  expect(writeText).toHaveBeenCalledWith(source)
  expect(await screen.findByText('Copied')).toHaveAttribute('role', 'status')
})
