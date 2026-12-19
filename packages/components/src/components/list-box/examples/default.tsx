import { ListBox } from '@ui-kit.ai/components'
import { LucideApple, LucideBanana, LucideCarrot, LucideLeafyGreen } from 'lucide-react'

export default function ListBoxDefault() {
    return (
        <ListBox
            aria-label='Food'
            items={[
                { icon: <LucideApple />, id: 'apple', textValue: 'Apple' },
                { icon: <LucideBanana />, id: 'banana', textValue: 'Banana' },
                { icon: <LucideCarrot />, id: 'carrot', textValue: 'Carrot' },
                { icon: <LucideLeafyGreen />, id: 'spinach', textValue: 'Spinach' },
            ]}
        />
    )
}
