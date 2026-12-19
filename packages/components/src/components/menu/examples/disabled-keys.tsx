import { Button, Menu, MenuTrigger, Popover } from '@ui-kit.ai/components'
import { LucideMenu } from 'lucide-react'

export default function MenuDisabledKeys() {
    return (
        <MenuTrigger>
            <Button
                aria-label='Food'
                isIcon
                variant='secondary'
            >
                <LucideMenu />
            </Button>
            <Popover>
                <Menu
                    disabledKeys={['banana']}
                    items={[
                        { id: 'apple', textValue: 'Apple' },
                        { id: 'banana', textValue: 'Banana' },
                        { id: 'cherry', textValue: 'Cherry' },
                    ]}
                />
            </Popover>
        </MenuTrigger>
    )
}
