'use client'

import { useFormState } from 'react-hook-form'

import type { Form } from '../form/form'

import { Button, type ButtonProps } from '../button/button'

export interface FormSubmitButtonProps extends ButtonProps {}

/**
 * {@linkcode FormSubmitButton} submits its {@linkcode Form}. It's disabled until it's edited, and pending while it
 * submits.
 */
export function FormSubmitButton({
    children = 'Submit',
    variant = 'primary',
    ...props
}: FormSubmitButtonProps) {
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
