import { ColorField, Input, Label } from '@ui-kit.ai/components'

export default function ColorFieldDefault() {
    return (
        <ColorField defaultValue='#5000ff'>
            <Label>Accent color</Label>
            <Input />
        </ColorField>
    )
}
