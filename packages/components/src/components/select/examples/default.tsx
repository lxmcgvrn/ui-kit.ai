import { Description, Label, Select, SelectButton } from '@ui-kit.ai/components'
import { LucideApple, LucideBanana, LucideCarrot, LucideLeafyGreen } from 'lucide-react'

export default function SelectDefault() {
    return (
        <Select
            items={[
                { icon: <LucideApple />, id: 'apple', textValue: 'Apple' },
                { icon: <LucideBanana />, id: 'banana', textValue: 'Banana' },
                { icon: <LucideCarrot />, id: 'carrot', textValue: 'Carrot' },
                { icon: <LucideLeafyGreen />, id: 'spinach', textValue: 'Spinach' },
            ]}
        >
            <Label>Favorite food</Label>
            <SelectButton />
            <Description>We use it to suggest recipes.</Description>
        </Select>
    )
}
