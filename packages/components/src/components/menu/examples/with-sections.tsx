import { IconApple, IconBanana, IconCarrot, IconLeaf, IconMenu2 } from '@tabler/icons-react'
import { Button, Menu, MenuTrigger, Popover } from '@ui-kit.ai/components'

export default function MenuWithSections() {
    return (
        <MenuTrigger>
            <Button
                aria-label='Food'
                isIcon
                variant='secondary'
            >
                <IconMenu2 />
            </Button>
            <Popover placement='right'>
                <Menu
                    items={[
                        {
                            id: 'fruits',
                            items: [
                                { icon: <IconBanana />, id: 'banana', textValue: 'Banana' },
                                { icon: <IconApple />, id: 'apple', textValue: 'Apple' },
                            ],
                            textValue: 'Fruits',
                        },
                        {
                            id: 'vegetables',
                            items: [
                                { icon: <IconCarrot />, id: 'carrot', textValue: 'Carrot' },
                                { icon: <IconLeaf />, id: 'spinach', textValue: 'Spinach' },
                            ],
                            textValue: 'Vegetables',
                        },
                    ]}
                />
            </Popover>
        </MenuTrigger>
    )
}
