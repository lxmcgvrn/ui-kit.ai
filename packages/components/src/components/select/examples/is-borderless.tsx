import { Label, Select, SelectButton } from '@ui-kit.ai/components'

export default function SelectIsBorderless() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <Select
                items={[
                    { id: 'apple', textValue: 'Apple' },
                    { id: 'banana', textValue: 'Banana' },
                ]}
            >
                <Label>Favorite fruit</Label>
                <SelectButton isBorderless />
            </Select>
        </div>
    )
}
