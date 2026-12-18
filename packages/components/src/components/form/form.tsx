'use client'

import type { ReactNode } from 'react'
import type { FieldValues, SubmitErrorHandler, SubmitHandler, UseFormProps } from 'react-hook-form'

import { FormProvider, useForm } from 'react-hook-form'
import { twMerge } from 'tailwind-merge'

/**
 * A form is a group of inputs that allows users to submit data to a server,
 * with support for providing field validation errors.
 */
export function Form<TFieldValues extends FieldValues = FieldValues>({
    children,
    className,
    onError,
    onSubmit,
    options,
}: {
    /**
     * Form field components & form submit button. They will be able to access `react-hook-form`'s form context.
     */
    children: ReactNode

    /**
     * Class name for the form.
     */
    className?: string

    /**
     * Called by react-hook-form's [`handleSubmit`](https://react-hook-form.com/docs/useform/handlesubmit)
     * when validation fails.
     */
    onError?: SubmitErrorHandler<TFieldValues>

    /**
     * Called by react-hook-form's [`handleSubmit`](https://react-hook-form.com/docs/useform/handlesubmit)
     * with the form's values, once they're valid.
     */
    onSubmit: SubmitHandler<TFieldValues>

    /**
     * Options for react-hook-form's [`useForm`](https://react-hook-form.com/docs/useform).
     */
    options?: UseFormProps<TFieldValues>
}) {
    const formMethods = useForm<TFieldValues>(options)

    return (
        <FormProvider {...formMethods}>
            <form
                className={twMerge(className, 'w-full')}
                onSubmit={(e) => void formMethods.handleSubmit(onSubmit, onError)(e)}
            >
                {children}
            </form>
        </FormProvider>
    )
}
Form.displayName = 'Form'
