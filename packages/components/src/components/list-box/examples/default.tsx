'use client'

import { ListBox } from '@ui-kit.ai/components'
import { AppleIcon, BananaIcon, CarrotIcon, LeafyGreenIcon } from 'lucide-react'

export default function ListBoxDefault() {
    return (
        <ListBox
            items={[
                { icon: <AppleIcon />, id: 'apple', textValue: 'Apple' },
                { icon: <BananaIcon />, id: 'banana', textValue: 'Banana' },
                { icon: <CarrotIcon />, id: 'carrot', textValue: 'Carrot' },
                { icon: <LeafyGreenIcon />, id: 'spinach', textValue: 'Spinach' },
            ]}
        />
    )
}
