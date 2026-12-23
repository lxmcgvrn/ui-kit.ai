import { ColorField, Input, Label } from '@ui-kit.ai/components'

export default function ColorFieldDisabled() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <ColorField
                defaultValue='#5000ff'
                isDisabled
            >
                <Label>Accent color</Label>
                <Input />
            </ColorField>
        </div>
    )
}
