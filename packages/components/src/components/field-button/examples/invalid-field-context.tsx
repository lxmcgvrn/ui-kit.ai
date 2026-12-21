import { IconClipboardCopy, IconEye, IconX } from '@tabler/icons-react'
import { FieldButton } from '@ui-kit.ai/components'

export default function FieldButtonInvalidFieldContext() {
    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <div className='error'>
                <div className='flex gap-2'>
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
            </div>
        </div>
    )
}
