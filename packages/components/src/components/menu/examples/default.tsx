'use client'

import { Button, Menu, MenuTrigger, Popover } from '@ui-kit.ai/components'
import { AppleIcon, BananaIcon, CarrotIcon, LeafyGreenIcon, MenuIcon } from 'lucide-react'

export default function MenuDefault() {
    return (
        <MenuTrigger defaultOpen>
            <Button
                className='px-2'
                isIcon
                variant='secondary'
            >
                <MenuIcon />
            </Button>
            <Popover placement='right'>
                <Menu
                    items={[
                        { icon: <AppleIcon />, id: 'apple', textValue: 'Apple' },
                        { icon: <BananaIcon />, id: 'banana', textValue: 'Banana' },
                        { icon: <CarrotIcon />, id: 'carrot', textValue: 'Carrot' },
                        { icon: <LeafyGreenIcon />, id: 'spinach', textValue: 'Spinach' },
                    ]}
                />
            </Popover>
        </MenuTrigger>
    )
}
