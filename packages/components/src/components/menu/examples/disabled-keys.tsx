'use client'

import { Button, Menu, MenuTrigger, Popover } from '@ui-kit.ai/components'
import { AppleIcon, BananaIcon, CarrotIcon, LeafyGreenIcon, MenuIcon } from 'lucide-react'

export default function MenuDisabledKeys() {
    return (
        <MenuTrigger>
            <Button
                className='px-2'
                isIcon
                variant='secondary'
            >
                <MenuIcon />
            </Button>
            <Popover>
                <Menu
                    disabledKeys={['carrot', 'spinach']}
                    items={[
                        {
                            id: 'fruits',
                            items: [
                                { icon: <BananaIcon />, id: 'banana', textValue: 'Banana' },
                                { icon: <AppleIcon />, id: 'apple', textValue: 'Apple' },
                            ],
                            textValue: 'Fruits',
                        },
                        {
                            id: 'vegetables',
                            items: [
                                { icon: <CarrotIcon />, id: 'carrot', textValue: 'Carrot' },
                                { icon: <LeafyGreenIcon />, id: 'spinach', textValue: 'Spinach' },
                            ],
                            textValue: 'Vegetables',
                        },
                    ]}
                />
            </Popover>
        </MenuTrigger>
    )
}
