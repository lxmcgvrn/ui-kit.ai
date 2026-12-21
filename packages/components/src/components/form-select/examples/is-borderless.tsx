import { IconApple, IconBanana, IconCarrot, IconLeaf } from '@tabler/icons-react'
import { Description, Label, Select, SelectButton } from '@ui-kit.ai/components'

export default function FormSelectIsBorderless() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <Select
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
                name='select'
            >
                <Label>This is a label for a field</Label>
                <SelectButton />
                <Description>This is a description for a field</Description>
            </Select>
        </div>
    )
}
