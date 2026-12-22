import { IconCopy, IconPencil, IconTrash } from '@tabler/icons-react'
import { ListBox } from '@ui-kit.ai/components'

export default function ListBoxIntentError() {
    return (
        <div
            className='w-3xs'
            data-example-layout
        >
            <ListBox
                aria-label='Actions'
                items={[
                    { icon: <IconPencil />, id: 'rename', textValue: 'Rename' },
                    { icon: <IconCopy />, id: 'duplicate', textValue: 'Duplicate' },
                    { icon: <IconTrash />, id: 'delete', intent: 'error', textValue: 'Delete' },
                ]}
            />
        </div>
    )
}
