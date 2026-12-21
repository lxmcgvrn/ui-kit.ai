import { IconClipboardCopy, IconEye, IconX } from '@tabler/icons-react'
import { FieldButton } from '@ui-kit.ai/components'

export default function FieldButtonDefault() {
    return (
        <div
            className='m-auto flex gap-2'
            data-example-layout
        >
            <FieldButton aria-label='Clear field'>
                <IconX />
            </FieldButton>
            <FieldButton aria-label='Toggle visibility'>
                <IconEye />
            </FieldButton>
            <FieldButton aria-label='Copy to clipboard'>
                <IconClipboardCopy />
            </FieldButton>
        </div>
    )
}
