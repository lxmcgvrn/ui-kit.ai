import { Button, Menu, MenuTrigger, Popover } from '@ui-kit.ai/components'
import { LucideMenu } from 'lucide-react'

export default function MenuWithSections() {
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
                    items={[
                        {
                            id: 'fruits',
                            items: [
                                { id: 'apple', textValue: 'Apple' },
                                { id: 'banana', textValue: 'Banana' },
                            ],
                            textValue: 'Fruits',
                        },
                        {
                            id: 'vegetables',
                            items: [
                                { id: 'carrot', textValue: 'Carrot' },
                                { id: 'spinach', textValue: 'Spinach' },
                            ],
                            textValue: 'Vegetables',
                        },
                    ]}
                />
            </Popover>
        </MenuTrigger>
    )
}
