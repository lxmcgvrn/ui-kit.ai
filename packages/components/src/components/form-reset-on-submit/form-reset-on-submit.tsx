'use client'

import { useEffect } from 'react'
import { useFormContext } from 'react-hook-form'

import type { Form } from '../form/form'

/**
 * Resets its {@linkcode Form} once it's submitted successfully.
 */
export function FormResetOnSubmit() {
    const {
        formState: { isSubmitSuccessful },
        reset,
    } = useFormContext()

    // It is recommended in the React Hook Form documentation to use `useEffect` to
    // handle side effects like resetting the form after a successful submission.
    useEffect(() => {
        if (isSubmitSuccessful) {
            reset()
        }
    }, [isSubmitSuccessful, reset])

    return null
}
FormResetOnSubmit.displayName = 'FormResetOnSubmit'
