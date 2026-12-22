import { expect, onTestFinished, test, vi } from 'vitest'
import { render, renderHook } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import { Autocomplete } from '../components/autocomplete/autocomplete'
import { Menu } from '../components/menu/menu'
import { SearchField } from '../components/search-field/search-field'
import { useKbd } from './use-kbd'

test.each([
    ['a key', 'b', 'b'],
    ['a key, whatever its case', 'b', 'B'],
    ['a key that needs Shift', '?', '{Shift>}?{/Shift}'],
    ['a modifier and a key', 'Control+B', '{Control>}b{/Control}'],
    ['several modifiers and a key', 'Control+Shift+B', '{Control>}{Shift>}b{/Shift}{/Control}'],
    ['Command, as Meta', 'Command+B', '{Meta>}b{/Meta}'],
    ['a sequence', 'ArrowUp ArrowUp ArrowDown', '{ArrowUp}{ArrowUp}{ArrowDown}'],
    ['a sequence with modifiers', 'Control+B Control+I', '{Control>}bi{/Control}'],
    ['the space bar', 'Control+Space', '{Control>}[Space]{/Control}'],
    ['a sequence, after a false start', 'g i', 'ggi'],
    [
        'a sequence, after too many of its first key',
        'ArrowUp ArrowUp ArrowDown',
        '{ArrowUp}{ArrowUp}{ArrowUp}{ArrowDown}',
    ],
])('calls back for %s', async (_, shortcut, keys) => {
    const callback = vi.fn()
    await renderHook(() => useKbd([[shortcut, callback]]))

    await userEvent.keyboard(keys)

    expect(callback).toHaveBeenCalledOnce()
})

test.each([
    ['another key', 'b', 'x'],
    ['a key with a modifier it does not name', 'b', '{Control>}b{/Control}'],
    ['a missing modifier', 'Control+Shift+B', '{Control>}b{/Control}'],
    ['an extra modifier', 'Control+B', '{Control>}{Shift>}b{/Shift}{/Control}'],
    ['part of a sequence', 'g i', 'g'],
    ['a sequence with another key in it', 'g i', 'gxi'],
    ['a sequence with a modifier', 'g i', '{Control>}g{/Control}i'],
])('does not call back for %s', async (_, shortcut, keys) => {
    const callback = vi.fn()
    await renderHook(() => useKbd([[shortcut, callback]]))

    await userEvent.keyboard(keys)

    expect(callback).not.toHaveBeenCalled()
})

test.each([
    { device: 'Macintosh', ignored: 'Control', modifier: 'Meta' },
    { device: 'Windows NT', ignored: 'Meta', modifier: 'Control' },
])('reads `Mod` as $modifier on $device', async ({ device, ignored, modifier }) => {
    const callback = vi.fn()
    vi.spyOn(navigator, 'userAgent', 'get').mockReturnValue(device)
    await renderHook(() => useKbd([['Mod+B', callback]]))

    await userEvent.keyboard(`{${ignored}>}b{/${ignored}}`)
    expect(callback).not.toHaveBeenCalled()

    await userEvent.keyboard(`{${modifier}>}b{/${modifier}}`)
    expect(callback).toHaveBeenCalledOnce()
})

test('throws for a modifier it does not know', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})

    await expect(renderHook(() => useKbd([['Ctrl+B', vi.fn()]]))).rejects.toThrow('"Ctrl"')

    // React logs the error too.
    consoleError.mockClear()
})

test('ignores the `keydown` without a key that autofill sends', async () => {
    const callback = vi.fn()
    const onError = vi.fn((event: ErrorEvent) => event.preventDefault())
    window.addEventListener('error', onError)
    onTestFinished(() => window.removeEventListener('error', onError))
    await renderHook(() => useKbd([['b', callback]]))

    document.dispatchEvent(new Event('keydown'))

    expect(onError).not.toHaveBeenCalled()
})

test('tells apart sequences that start with the same key', async () => {
    const goHome = vi.fn()
    const goToInbox = vi.fn()
    await renderHook(() =>
        useKbd([
            ['g h', goHome],
            ['g i', goToInbox],
        ])
    )

    await userEvent.keyboard('gi')

    expect(goHome).not.toHaveBeenCalled()
    expect(goToInbox).toHaveBeenCalledOnce()
})

test('calls back once while a key is held down', async () => {
    const callback = vi.fn()
    await renderHook(() => useKbd([['b', callback]]))

    await userEvent.keyboard('{b>3/}')

    expect(callback).toHaveBeenCalledOnce()
})

test("prevents the browser's own shortcut", async () => {
    const callback = vi.fn()
    await renderHook(() => useKbd([['Control+B', callback]]))
    const event = new KeyboardEvent('keydown', { cancelable: true, ctrlKey: true, key: 'b' })

    document.dispatchEvent(event)

    expect(event.defaultPrevented).toBe(true)
})

test('calls the latest callback', async () => {
    const callback = vi.fn()
    const latest = vi.fn()
    const { rerender } = await renderHook(
        (props?: { onPress: () => void }) => useKbd([['b', props?.onPress ?? callback]]),
        { initialProps: { onPress: callback } }
    )

    await rerender({ onPress: latest })
    await userEvent.keyboard('b')

    expect(callback).not.toHaveBeenCalled()
    expect(latest).toHaveBeenCalledOnce()
})

test('stops once unmounted', async () => {
    const callback = vi.fn()
    const { unmount } = await renderHook(() => useKbd([['b', callback]]))

    await unmount()
    await userEvent.keyboard('b')

    expect(callback).not.toHaveBeenCalled()
})

test.each([
    ['a text input', <input key='text' />],
    [
        'a search input',
        <input
            key='search'
            type='search'
        />,
    ],
    [
        'an email input',
        <input
            key='email'
            type='email'
        />,
    ],
    ['a text area', <textarea key='textarea' />],
    [
        'editable text',
        <div
            contentEditable
            key='editable'
            role='textbox'
        />,
    ],
])('ignores what is typed into %s, unless told not to', async (_, field) => {
    const callback = vi.fn()
    await render(field)
    const { rerender } = await renderHook(
        (props?: { disableTextInputs?: boolean }) => useKbd([['b', callback]], props),
        { initialProps: {} }
    )
    await userEvent.tab()

    await userEvent.keyboard('b')
    expect(callback).not.toHaveBeenCalled()

    await rerender({ disableTextInputs: false })
    await userEvent.keyboard('b')
    expect(callback).toHaveBeenCalledOnce()
})

// It sends each key press again, from its menu.
test('ignores what is typed into an `Autocomplete`', async () => {
    const callback = vi.fn()
    const screen = await render(
        <Autocomplete>
            <SearchField aria-label='Search' />
            <Menu
                aria-label='Results'
                items={[{ id: 'bread', textValue: 'Bread' }]}
            />
        </Autocomplete>
    )
    await renderHook(() => useKbd([['b', callback]]))
    await screen.getByRole('searchbox').click()

    await userEvent.keyboard('b')

    expect(callback).not.toHaveBeenCalled()
})

test('calls back from a checkbox', async () => {
    const callback = vi.fn()
    const screen = await render(<input type='checkbox' />)
    await renderHook(() => useKbd([['b', callback]]))
    await screen.getByRole('checkbox').click()

    await userEvent.keyboard('b')

    expect(callback).toHaveBeenCalledOnce()
})
