import { ColorField, Input, Label } from '@ui-kit.ai/components'

export default function ColorFieldDisabled() {
    return (
        <ColorField
            defaultValue='#5000ff'
            isDisabled
        >
            <Label>Accent color</Label>
            <Input />
        </ColorField>
    )
}
