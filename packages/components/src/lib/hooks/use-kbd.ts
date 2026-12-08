import { useEffect, useRef } from 'react'

export interface UseKbdShortcutsOptions {
  /** Ignores key presses in text fields. */
  disableTextInputs?: boolean
}

/**
 * Runs a callback for a key (`d`), a combo (`Control+D`) or a sequence (`g+h`).
 * @see https://www.taniarascia.com/keyboard-shortcut-hook-react/
 */
export function useKbd(map: [string, () => void][], options: UseKbdShortcutsOptions = { disableTextInputs: true }) {
  const progress = useRef(new Map<string, number>())
  const { disableTextInputs } = options

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || (disableTextInputs === true && isTextInput(event.target))) return

      for (const [shortcut, callback] of map) {
        const result = advance(shortcut, event, progress.current)
        if (result === 'miss') continue
        if (result === 'fire') {
          event.preventDefault()
          event.stopPropagation()
          callback()
        }
        return
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [map, disableTextInputs])
}

function isTextInput(target: EventTarget | null) {
  return (
    target instanceof HTMLTextAreaElement ||
    (target instanceof HTMLInputElement && target.type === 'text') ||
    (target instanceof HTMLElement && target.isContentEditable)
  )
}

/** Steps a shortcut on by one key press: it fires, waits for more, or misses. */
function advance(shortcut: string, event: KeyboardEvent, progress: Map<string, number>): 'fire' | 'miss' | 'pending' {
  const keys = shortcut.split('+')
  const last = keys.length - 1
  const isPressed = (key: string | undefined) => key?.toLowerCase() === event.key.toLowerCase()

  if (last === 0) return isPressed(shortcut) ? 'fire' : 'miss'

  if (MODIFIERS.has(keys[0] ?? '')) {
    const isHeld = keys.slice(0, last).every((key) => MODIFIERS.get(key)?.(event) ?? false)
    return isHeld && isPressed(keys[last]) ? 'fire' : 'miss'
  }

  const step = progress.get(shortcut) ?? 0
  if (!isPressed(keys[step])) {
    progress.set(shortcut, 0)
    return 'miss'
  }
  progress.set(shortcut, step === last ? 0 : step + 1)
  return step === last ? 'fire' : 'pending'
}

const MODIFIERS = new Map<string, (event: KeyboardEvent) => boolean>([
  ['Alt', (event) => event.altKey],
  ['Command', (event) => event.metaKey],
  ['Control', (event) => event.ctrlKey],
  ['Meta', (event) => event.metaKey],
  ['Shift', (event) => event.shiftKey],
])
