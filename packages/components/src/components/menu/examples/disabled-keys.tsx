import { Button, Menu, MenuTrigger, Popover } from '@ui-kit.ai/components'
import { LucideApple, LucideBanana, LucideCarrot, LucideLeafyGreen, LucideMenu } from 'lucide-react'

export default function MenuDisabledKeys() {
    return (
        <MenuTrigger>
            <Button
                className='px-2'
                isIcon
                variant='secondary'
            >
                <LucideMenu />
            </Button>
            <Popover>
                <Menu
                    disabledKeys={['carrot', 'spinach']}
                    items={[
                        {
                            id: 'fruits',
                            items: [
                                { icon: <LucideBanana />, id: 'banana', textValue: 'Banana' },
                                { icon: <LucideApple />, id: 'apple', textValue: 'Apple' },
                            ],
                            textValue: 'Fruits',
                        },
                        {
                            id: 'vegetables',
                            items: [
                                { icon: <LucideCarrot />, id: 'carrot', textValue: 'Carrot' },
                                { icon: <LucideLeafyGreen />, id: 'spinach', textValue: 'Spinach' },
                            ],
                            textValue: 'Vegetables',
                        },
                    ]}
                />
            </Popover>
        </MenuTrigger>
    )
}
