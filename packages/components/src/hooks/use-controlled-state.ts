import { useCallback, useState } from 'react'

/**
 * State that the parent owns when it passes `value`, and the hook owns
 * otherwise. `onChange` runs only when the value actually changes.
 */
export function useControlledState<T>(
    value: T | undefined,
    defaultValue: T,
    onChange?: (value: T) => void
) {
    const [internalValue, setInternalValue] = useState(defaultValue)
    const isControlled = value !== undefined
    const currentValue = isControlled ? value : internalValue

    const setValue = useCallback(
        (next: T) => {
            if (!isControlled) setInternalValue(next)
            if (!Object.is(next, currentValue)) onChange?.(next)
        },
        [currentValue, isControlled, onChange]
    )

    return [currentValue, setValue] as const
}
