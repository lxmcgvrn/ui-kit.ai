import { render } from '@testing-library/react'
import { expect, test } from 'vitest'

import { CodeInline } from './code-inline'

test('a snippet over two lines keeps the break between them', () => {
  const { container } = render(<CodeInline>{'git add .\ngit commit'}</CodeInline>)

  expect(container.textContent).toBe('git add .\ngit commit')
})
