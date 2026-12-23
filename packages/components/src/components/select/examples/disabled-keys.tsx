import { IconApple, IconBanana, IconCherry } from '@tabler/icons-react'
import { Label, Select, SelectButton } from '@ui-kit.ai/components'

export default function SelectDisabledKeys() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <Select
                disabledKeys={['banana']}
                items={[
                    { icon: <IconApple />, id: 'apple', textValue: 'Apple' },
                    { icon: <IconBanana />, id: 'banana', textValue: 'Banana' },
                    { icon: <IconCherry />, id: 'cherry', textValue: 'Cherry' },
                ]}
            >
                <Label>Favorite fruit</Label>
                <SelectButton />
            </Select>
        </div>
    )
}
