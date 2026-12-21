import { IconApple, IconBanana, IconCarrot, IconLeaf } from '@tabler/icons-react'
import { Description, Label, Select, SelectButton } from '@ui-kit.ai/components'

export default function SelectDisabledKeys() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <Select
                disabledKeys={['carrot', 'spinach']}
                items={[
                    {
                        id: 'fruits',
                        items: [
                            { icon: <IconBanana />, id: 'banana', textValue: 'Banana' },
                            { icon: <IconApple />, id: 'apple', textValue: 'Apple' },
                        ],
                        textValue: 'Fruits',
                    },
                    {
                        id: 'vegetables',
                        items: [
                            { icon: <IconCarrot />, id: 'carrot', textValue: 'Carrot' },
                            { icon: <IconLeaf />, id: 'spinach', textValue: 'Spinach' },
                        ],
                        textValue: 'Vegetables',
                    },
                ]}
            >
                <Label>This is a label for a field</Label>
                <SelectButton />
                <Description>This is a description for a field</Description>
            </Select>
        </div>
    )
}
