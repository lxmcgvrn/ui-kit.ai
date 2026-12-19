import { Label, Select, SelectButton } from '@ui-kit.ai/components'

export default function SelectIsDisabled() {
    return (
        <Select
            isDisabled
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
