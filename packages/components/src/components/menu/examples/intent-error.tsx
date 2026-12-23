import { IconCopy, IconDots, IconPencil, IconTrash } from '@tabler/icons-react'
import { Button, Menu, MenuTrigger, Popover } from '@ui-kit.ai/components'

export default function MenuIntentError() {
    return (
        <MenuTrigger defaultOpen>
            <Button
                aria-label='Actions'
                isIcon
                variant='secondary'
            >
                <IconDots />
            </Button>
            <Popover placement='right'>
                <Menu
                    items={[
                        { icon: <IconPencil />, id: 'rename', textValue: 'Rename' },
                        { icon: <IconCopy />, id: 'duplicate', textValue: 'Duplicate' },
                        { icon: <IconTrash />, id: 'delete', intent: 'error', textValue: 'Delete' },
                    ]}
                />
            </Popover>
        </MenuTrigger>
    )
}
