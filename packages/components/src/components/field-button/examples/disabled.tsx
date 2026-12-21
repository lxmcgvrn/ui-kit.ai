import { IconClipboardCopy, IconEye, IconX } from '@tabler/icons-react'
import { FieldButton } from '@ui-kit.ai/components'

export default function FieldButtonDisabled() {
    return (
        <div
            className='m-auto flex gap-2'
            data-example-layout
        >
            <FieldButton
                aria-label='Clear field'
                isDisabled
            >
                <IconX />
            </FieldButton>
            <FieldButton
                aria-label='Toggle visibility'
                isDisabled
            >
                <IconEye />
            </FieldButton>
            <FieldButton
                aria-label='Copy to clipboard'
                isDisabled
            >
                <IconClipboardCopy />
            </FieldButton>
        </div>
    )
}
