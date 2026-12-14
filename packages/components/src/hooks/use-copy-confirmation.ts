import { useCallback, useEffect, useRef, useState } from 'react'

/** How long the "copied" confirmation stands in for the resting state. */
export const COPY_CONFIRM_MS = 1500

/**
 * Flags a successful copy for a moment, so the UI can confirm it.
 */
export function useCopyConfirmation() {
    const [hasCopied, setHasCopied] = useState(false)
    const timeout = useRef<number | undefined>(undefined)

    useEffect(() => {
        return () => {
            window.clearTimeout(timeout.current)
        }
    }, [])

    const confirmCopy = useCallback(() => {
        setHasCopied(true)
        window.clearTimeout(timeout.current)
        timeout.current = window.setTimeout(() => {
            setHasCopied(false)
        }, COPY_CONFIRM_MS)
    }, [])

    return { confirmCopy, hasCopied }
}
