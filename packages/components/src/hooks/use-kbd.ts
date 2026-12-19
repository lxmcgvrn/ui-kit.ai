'use client'

/**
 * This hook implementation draws heavily form this article by Tania Rascia:
 * https://www.taniarascia.com/keyboard-shortcut-hook-react/#conclusion
 *
 * (You should also check out her excellent New Moon syntax theme, which I've
 * been using everyday since 2020: https://github.com/taniarascia/new-moon)
 */

import { useEffect, useRef } from 'react'

/**
 * Options for `useKbd`.
 */
export interface UseKbdShortcutsOptions {
    /**
     * Whether to ignore shortcuts while a text input has focus.
     */
    disableTextInputs?: boolean
}

// The event property that says whether each modifier is held down.
const MODIFIERS = new Map<string | undefined, 'altKey' | 'ctrlKey' | 'metaKey' | 'shiftKey'>([
    ['Alt', 'altKey'],
    ['Command', 'metaKey'],
    ['Control', 'ctrlKey'],
    ['Meta', 'metaKey'],
    ['Shift', 'shiftKey'],
])

/**
 * Calls a function when its keyboard shortcut is pressed. By default, shortcuts typed into a text
 * input are ignored.
 */
export function useKbd(
    map: [string, () => void][],
    { disableTextInputs = false }: UseKbdShortcutsOptions = { disableTextInputs: true }
) {
    const progress = useRef(new Map<string, number>())

    useEffect(() => {
        function handleKeyDown(event: KeyboardEvent) {
            if (event.repeat || (disableTextInputs && isTextInput(event.target))) return

            for (const [shortcut, callback] of map) {
                const keys = shortcut.split('+')
                const pressed = countPressed(event, keys, progress.current.get(shortcut) ?? 0)
                const isComplete = pressed === keys.length
                progress.current.set(shortcut, isComplete ? 0 : pressed)

                if (isComplete) {
                    event.preventDefault()
                    event.stopPropagation()
                    callback()
                }
                if (pressed > 0) return
            }
        }

        document.addEventListener('keydown', handleKeyDown)

        return () => {
            document.removeEventListener('keydown', handleKeyDown)
        }
    }, [disableTextInputs, map])
}

/**
 * How many of a shortcut's keys have been pressed, counting this event. `previous` is how many of a
 * sequence, such as `ArrowUp+ArrowDown`, were pressed before it.
 */
function countPressed(event: KeyboardEvent, keys: string[], previous: number) {
    const isPressed = (key?: string) => key?.toLowerCase() === event.key.toLowerCase()
    const isHeld = (key: string) => {
        const modifier = MODIFIERS.get(key)
        return modifier != null && event[modifier]
    }

    if (MODIFIERS.has(keys[0])) {
        return keys.slice(0, -1).every(isHeld) && isPressed(keys.at(-1)) ? keys.length : 0
    }
    return isPressed(keys[previous]) ? previous + 1 : 0
}

function isTextInput(target: EventTarget | null) {
    if (target instanceof HTMLInputElement) return target.type === 'text'
    return (
        target instanceof HTMLTextAreaElement ||
        (target instanceof HTMLElement && target.isContentEditable)
    )
}
