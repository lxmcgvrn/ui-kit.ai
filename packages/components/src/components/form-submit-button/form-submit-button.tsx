'use client'

import type { ComponentProps } from 'react'

import { useFormState } from 'react-hook-form'

import type { Form } from '../form/form'

import { Button } from '../button/button'

/**
 * A button that submits its {@linkcode Form}. It's disabled until the form changes, and pending while it's
 * submitted.
 */
export function FormSubmitButton({
    children = 'Submit',
    variant = 'primary',
    ...props
}: ComponentProps<typeof Button>) {
    const { isDirty, isSubmitting, isValidating } = useFormState()

    return (
        <Button
            {...props}
            isDisabled={isDirty === false}
            isPending={props.isPending === true || isSubmitting === true || isValidating === true}
            type='submit'
            variant={variant}
        >
            {children}
        </Button>
    )
}
FormSubmitButton.displayName = 'FormSubmitButton'
