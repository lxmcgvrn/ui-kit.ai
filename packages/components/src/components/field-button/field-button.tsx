'use client'

import { mergeClassName } from '../../lib/merge-class-name'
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
            className={mergeClassName(
                [
                    'px-1 py-px',
                    'text-placeholder',
                    'group-invalid:error',
                    'not-last-of-type:mr-px last-of-type:mr-1',
                ],
                props.className
            )}
            excludeFromTabOrder
        />
    )
}
FieldButton.displayName = 'FieldButton'
