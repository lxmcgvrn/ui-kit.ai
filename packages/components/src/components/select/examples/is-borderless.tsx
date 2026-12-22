import { IconApple, IconBanana } from '@tabler/icons-react'
import { Label, Select, SelectButton } from '@ui-kit.ai/components'

export default function SelectIsBorderless() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <Select
                items={[
                    { icon: <IconApple />, id: 'apple', textValue: 'Apple' },
                    { icon: <IconBanana />, id: 'banana', textValue: 'Banana' },
                ]}
            >
                <Label>Favorite fruit</Label>
                <SelectButton isBorderless />
            </Select>
        </div>
    )
}
