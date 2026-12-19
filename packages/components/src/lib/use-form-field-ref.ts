import type { RefCallBack } from 'react-hook-form'

import { type Ref, useImperativeHandle, useRef } from 'react'

/**
 * What people use to fill in a field: its input, or a select's button.
 */
const CONTROL = 'input:not([type="hidden"]), textarea, [aria-haspopup="listbox"]'

/**
 * A ref for a field's outer element, which it gives to the field's own `ref`. That
 * element can't take focus, so `react-hook-form` gets a way to focus the control instead.
 */
export function useFormFieldRef(formRef: RefCallBack, ref: Ref<HTMLDivElement> | undefined) {
    const fieldRef = useRef<HTMLDivElement>(null)

    useImperativeHandle<HTMLDivElement | null, HTMLDivElement | null>(
        ref,
        () => fieldRef.current,
        []
    )
    useImperativeHandle(
        formRef,
        () => ({
            focus: () => fieldRef.current?.querySelector<HTMLElement>(CONTROL)?.focus(),
        }),
        []
    )

    return fieldRef
}
