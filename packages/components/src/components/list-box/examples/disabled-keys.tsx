'use client'

import { ListBox } from '@ui-kit.ai/components'
import { AppleIcon, BananaIcon, CarrotIcon, LeafyGreenIcon } from 'lucide-react'

export default function ListBoxDisabledKeys() {
    return (
        <ListBox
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
    )
}
