import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { userEvent } from 'vitest/browser'

import { Button } from './button/button'

/** Each state, with a plain element in that state. */
const STATES = [
  { attribute: 'data-disabled', className: 'disabled:order-1', html: '<button disabled></button>' },
  { attribute: 'data-empty', className: 'empty:order-1', html: '<div></div>' },
  { attribute: 'data-expanded', className: 'expanded:order-1', html: '<div expanded></div>' },
  { attribute: 'data-focus-visible', className: 'focus-visible:order-1', html: '<input autofocus>' },
  { attribute: 'data-focus-within', className: 'focus-within:order-1', html: '<div><input autofocus></div>' },
  { attribute: 'data-focused', className: 'focus:order-1', html: '<input autofocus>' },
  { attribute: 'data-hovered', className: 'hover:order-1', html: '<button>Hover</button>' },
  { attribute: 'data-indeterminate', className: 'indeterminate:order-1', html: '<progress></progress>' },
  { attribute: 'data-invalid', className: 'invalid:order-1', html: '<input required>' },
  { attribute: 'data-open', className: 'open:order-1', html: '<details open></details>' },
  { attribute: 'data-placeholder', className: 'placeholder-shown:order-1', html: '<input placeholder="Glaze">' },
  { attribute: 'data-readonly', className: 'read-only:order-1', html: '<input readonly>' },
  { attribute: 'data-required', className: 'required:order-1', html: '<input required>' },
]

function getOrder(element: Element) {
  return getComputedStyle(element).order
}

/** Puts a plain element on the page, focused or hovered if its state needs it. */
async function mount(html: string, className: string) {
  const { container } = render(<div dangerouslySetInnerHTML={{ __html: html }} />)
  const element = container.firstElementChild?.firstElementChild
  if (!(element instanceof HTMLElement)) throw new Error('The markup has no element')
  element.classList.add(className)
  container.querySelector<HTMLElement>('[autofocus]')?.focus()
  if (className.startsWith('hover:')) await userEvent.hover(element)
  return element
}

test.each(STATES)('$className styles a plain element in that state', async ({ className, html }) => {
  expect(getOrder(await mount(html, className))).toBe('1')
})

test.each(STATES)('$className styles a React Aria element by its $attribute', ({ attribute, className }) => {
  render(
    <div
      className={className}
      data-rac=''
      data-testid='element'
      {...{ [attribute]: '' }}
    >
      Glaze
    </div>
  )

  expect(getOrder(screen.getByTestId('element'))).toBe('1')
})

test.each(STATES.filter(({ attribute }) => attribute !== 'data-placeholder'))(
  '$className skips a React Aria element in the native state',
  async ({ className, html }) => {
    const element = await mount(html, className)

    element.dataset.rac = ''

    expect(getOrder(element)).toBe('0')
  }
)

test("a host's hover class beats the component's own", async () => {
  render(
    <Button
      className='hover:bg-(--red-500)'
      variant='secondary'
    >
      Fire
    </Button>
  )
  const button = screen.getByRole('button', { name: 'Fire' })

  await userEvent.hover(button)

  expect(button).not.toHaveClass('hover:bg-tint-hover')
  await expect.poll(() => getComputedStyle(button).backgroundColor).toBe(resolveColor('var(--red-500)'))
})

function resolveColor(color: string) {
  render(
    <div
      data-testid='swatch'
      style={{ backgroundColor: color }}
    />
  )
  return getComputedStyle(screen.getByTestId('swatch')).backgroundColor
}
