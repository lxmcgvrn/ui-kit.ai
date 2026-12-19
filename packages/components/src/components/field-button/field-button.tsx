'use client'

import { twMerge } from 'tailwind-variants'

import { Button, type ButtonProps } from '../button/button'

export interface FieldButtonProps extends Omit<
    ButtonProps,
    'excludeFromTabOrder' | 'isIcon' | 'variant'
> {}

/**
 * {@linkcode FieldButton} is a small button inside a field, such as one that clears, copies or reveals its value.
 */
export function FieldButton({ ...props }: FieldButtonProps) {
    return (
        <Button
            isIcon
            variant='tertiary'
            {...props}
            className={(rp) =>
                twMerge(
                    '!size-6',
                    'align-middle',
                    'text-placeholder',
                    'group-invalid:error',
                    'last-of-type:mr-1 [&:not(:last-of-type)]:mr-px',
                    '[&_svg]:size-3 [&_svg]:shrink-0',
                    typeof props.className === 'function' ? props.className(rp) : props.className
                )
            }
            excludeFromTabOrder
        />
    )
}
FieldButton.displayName = 'FieldButton'
