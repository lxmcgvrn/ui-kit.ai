import { ListBox } from '@ui-kit.ai/components'
import { LucideApple, LucideBanana, LucideCarrot, LucideLeafyGreen } from 'lucide-react'

export default function ListBoxDisabledKeys() {
    return (
        <ListBox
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
    )
}
