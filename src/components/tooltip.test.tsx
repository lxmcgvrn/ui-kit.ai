import { render, screen, waitFor } from '@testing-library/react'
import { userEvent } from '@vitest/browser/context'
import { expect, test } from 'vitest'

import { Button } from './button'
import { Tooltip, TooltipTrigger } from './tooltip'

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

test('the tooltip a hand-off replaces is removed once it has left', async () => {
  render(
    <div style={{ display: 'flex', gap: 24, padding: 80 }}>
      {['One', 'Two'].map((name) => (
        <TooltipTrigger key={name}>
          <Button>{name}</Button>
          <Tooltip>{`${name} tip`}</Tooltip>
        </TooltipTrigger>
      ))}
    </div>
  )
  // A tooltip ignores the first hover until the pointer has moved once.
  await userEvent.hover(document.body)
  await sleep(50)

  await userEvent.hover(screen.getByRole('button', { name: 'One' }))
  await screen.findByText('One tip')
  await sleep(300) // let it become visible, so it has a transition to finish

  await userEvent.hover(screen.getByRole('button', { name: 'Two' }))
  await screen.findByText('Two tip')

  await waitFor(
    () => {
      expect(screen.queryByText('One tip')).toBeNull()
    },
    { timeout: 8000 }
  )
}, 15000)
