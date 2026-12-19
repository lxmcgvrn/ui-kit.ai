import { Label, Select, SelectButton } from '@ui-kit.ai/components'

export default function SelectDisabledKeys() {
    return (
        <Select
            disabledKeys={['banana']}
            items={[
                { id: 'apple', textValue: 'Apple' },
                { id: 'banana', textValue: 'Banana' },
                { id: 'cherry', textValue: 'Cherry' },
            ]}
        >
            <Label>Favorite fruit</Label>
            <SelectButton />
        </Select>
    )
}
