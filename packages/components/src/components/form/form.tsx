'use client'

import type { ReactNode } from 'react'
import type { FieldValues, SubmitErrorHandler, SubmitHandler, UseFormProps } from 'react-hook-form'

import { FormProvider, useForm } from 'react-hook-form'
import { twMerge } from 'tailwind-variants'

export interface FormProps<TFieldValues extends FieldValues = FieldValues> {
    /**
     * The fields and submit button, which can use the form's `react-hook-form` context.
     */
    children: ReactNode

    /**
     * The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element.
     */
    className?: string

    /**
     * Called by `react-hook-form`'s [`handleSubmit`](https://react-hook-form.com/docs/useform/handlesubmit)
     * when validation fails.
     */
    onError?: SubmitErrorHandler<TFieldValues>

    /**
     * Called by `react-hook-form`'s [`handleSubmit`](https://react-hook-form.com/docs/useform/handlesubmit)
     * with the form's values, once they're valid.
     */
    onSubmit: SubmitHandler<TFieldValues>

    /**
     * Options for `react-hook-form`'s [`useForm`](https://react-hook-form.com/docs/useform).
     */
    options?: UseFormProps<TFieldValues>
}

/**
 * {@linkcode Form} holds a set of fields, which `react-hook-form` validates before it calls its `onSubmit` prop.
 */
export function Form<TFieldValues extends FieldValues = FieldValues>({
    children,
    className,
    onError,
    onSubmit,
    options,
}: FormProps<TFieldValues>) {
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
