import { IconApple, IconBanana, IconCarrot, IconLeaf, IconMenu2 } from '@tabler/icons-react'
import { Button, Menu, MenuTrigger, Popover } from '@ui-kit.ai/components'

export default function MenuDisabledKeys() {
    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <MenuTrigger>
                <Button
                    className='px-2'
                    isIcon
                    variant='secondary'
                >
                    <IconMenu2 />
                </Button>
                <Popover>
                    <Menu
                        disabledKeys={['carrot', 'spinach']}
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
        </div>
    )
}
