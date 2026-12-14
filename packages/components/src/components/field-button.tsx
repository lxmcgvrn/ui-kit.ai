import type { ComponentProps } from 'react'

import { twMerge } from 'tailwind-merge'

import { Button } from './button'

/**
 * A field button can used inside a group component
 * to add additional functionality to a field. It is left out of the tab order
 * unless `excludeFromTabOrder` is `false`.
 */
export function FieldButton({
    excludeFromTabOrder = true,
    ...props
}: Omit<ComponentProps<typeof Button>, 'isIcon' | 'variant'>) {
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
            excludeFromTabOrder={excludeFromTabOrder}
        />
    )
}
FieldButton.displayName = 'FieldButton'
