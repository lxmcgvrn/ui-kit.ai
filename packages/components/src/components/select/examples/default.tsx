import { IconApple, IconBanana, IconCarrot, IconLeaf } from '@tabler/icons-react'
import { Description, Label, Select, SelectButton } from '@ui-kit.ai/components'

export default function SelectDefault() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <Select
                items={[
                    { icon: <IconApple />, id: 'apple', textValue: 'Apple' },
                    { icon: <IconBanana />, id: 'banana', textValue: 'Banana' },
                    { icon: <IconCarrot />, id: 'carrot', textValue: 'Carrot' },
                    { icon: <IconLeaf />, id: 'spinach', textValue: 'Spinach' },
                ]}
            >
                <Label>Favorite food</Label>
                <SelectButton />
                <Description>You can change this at any time.</Description>
            </Select>
        </div>
    )
}
