import { IconApple, IconBanana, IconCherry, IconMenu2 } from '@tabler/icons-react'
import { Button, Menu, MenuTrigger, Popover } from '@ui-kit.ai/components'

export default function MenuDisabledKeys() {
    return (
        <MenuTrigger>
            <Button
                aria-label='Fruit'
                isIcon
                variant='secondary'
            >
                <IconMenu2 />
            </Button>
            <Popover placement='right'>
                <Menu
                    disabledKeys={['banana']}
                    items={[
                        { icon: <IconApple />, id: 'apple', textValue: 'Apple' },
                        { icon: <IconBanana />, id: 'banana', textValue: 'Banana' },
                        { icon: <IconCherry />, id: 'cherry', textValue: 'Cherry' },
                    ]}
                />
            </Popover>
        </MenuTrigger>
    )
}
