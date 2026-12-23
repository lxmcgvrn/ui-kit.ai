import { IconApple, IconBanana, IconCarrot, IconLeaf, IconMenu2 } from '@tabler/icons-react'
import { Button, Menu, MenuTrigger, Popover } from '@ui-kit.ai/components'

export default function MenuDefault() {
    return (
        <MenuTrigger defaultOpen>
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
                        { icon: <IconApple />, id: 'apple', textValue: 'Apple' },
                        { icon: <IconBanana />, id: 'banana', textValue: 'Banana' },
                        { icon: <IconCarrot />, id: 'carrot', textValue: 'Carrot' },
                        { icon: <IconLeaf />, id: 'spinach', textValue: 'Spinach' },
                    ]}
                />
            </Popover>
        </MenuTrigger>
    )
}
