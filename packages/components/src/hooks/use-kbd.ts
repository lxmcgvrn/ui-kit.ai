'use client'

import { useEffect, useRef } from 'react'

/**
 * Options for `useKbd`.
 */
export interface UseKbdShortcutsOptions {
    /**
     * Whether to ignore what is typed into a text field. On by default.
     */
    disableTextInputs?: boolean
}

type ModifierProperty = 'altKey' | 'ctrlKey' | 'metaKey' | 'shiftKey'

// The event property that says whether each modifier is held down.
const MODIFIERS = new Map<string, ModifierProperty>([
    ['Alt', 'altKey'],
    ['Command', 'metaKey'],
    ['Control', 'ctrlKey'],
    ['Meta', 'metaKey'],
    ['Shift', 'shiftKey'],
])

// The types of `<input>` that nobody types into.
const NON_TEXT_INPUTS = new Set([
    'button',
    'checkbox',
    'color',
    'file',
    'image',
    'radio',
    'range',
    'reset',
    'submit',
])

interface Press {
    key: string
    modifiers: ModifierProperty[]
}

/**
 * Calls a function when its keyboard shortcut is pressed, wherever the focus is on the page.
 *
 * Keys to hold together have a `+` between them, such as `Control+Shift+K`, and keys to press one after
 * the other have a space, such as `g i`. `Mod` is ⌘ on Apple devices, and Control on others. `Space` is
 * the space bar, and other keys have the names that
 * [`KeyboardEvent.key`](https://developer.mozilla.org/en-US/docs/Web/API/UI_Events/Keyboard_event_key_values)
 * gives them.
 */
export function useKbd(
    map: [shortcut: string, callback: () => void][],
    { disableTextInputs = true }: UseKbdShortcutsOptions = {}
) {
    const lastEvents = useRef<KeyboardEvent[]>([])

    useEffect(() => {
        const shortcuts = map.map(([shortcut, callback]) => ({
            callback,
            presses: shortcut.split(' ').map(parsePress),
        }))
        const longest = Math.max(...shortcuts.map(({ presses }) => presses.length))

        function handleKeyDown(event: KeyboardEvent) {
            // Browsers also send a `keydown` without a key when they fill in a form.
            if (!(event instanceof KeyboardEvent)) {
                return
            }
            if (event.repeat || MODIFIERS.has(event.key)) {
                return
            }
            if (disableTextInputs && isTextInput(document.activeElement)) {
                return
            }

            lastEvents.current = [...lastEvents.current, event].slice(-longest)
            const match = shortcuts.find(({ presses }) =>
                presses.every((press, index) =>
                    isPressed(press, lastEvents.current.at(index - presses.length))
                )
            )
            if (match == null) {
                return
            }

            lastEvents.current = []
            event.preventDefault()
            event.stopPropagation()
            match.callback()
        }

        document.addEventListener('keydown', handleKeyDown)

        return () => {
            document.removeEventListener('keydown', handleKeyDown)
        }
    }, [disableTextInputs, map])
}

function isPressed({ key, modifiers }: Press, event?: KeyboardEvent) {
    if (event?.key.toLowerCase() !== key) {
        return false
    }

    return [...MODIFIERS.values()].every((modifier) => {
        // Some keys need Shift, such as `?`, so a key on its own can be pressed with it.
        if (modifier === 'shiftKey' && modifiers.length === 0) {
            return true
        }
        return event[modifier] === modifiers.includes(modifier)
    })
}

function isTextInput(element: Element | null) {
    if (element instanceof HTMLInputElement) {
        return !NON_TEXT_INPUTS.has(element.type)
    }
    return (
        element instanceof HTMLTextAreaElement ||
        (element instanceof HTMLElement && element.isContentEditable)
    )
}

/**
 * Reads keys that are held together, such as `Control+Shift+K`.
 */
function parsePress(press: string): Press {
    const names = press.split('+')
    const key = names.pop()?.toLowerCase() ?? ''

    return { key: key === 'space' ? ' ' : key, modifiers: names.map(readModifier) }
}

function readModifier(name: string) {
    if (name === 'Mod') {
        return navigator.userAgent.includes('Mac') ? 'metaKey' : 'ctrlKey'
    }

    const modifier = MODIFIERS.get(name)
    if (modifier == null) {
        throw new Error(`useKbd doesn't know the modifier "${name}"`)
    }
    return modifier
}
