import { CheckboxButton, CheckboxField } from '@ui-kit.ai/components'

export default function CheckboxFieldDefault() {
    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <CheckboxField>
                <CheckboxButton>Remember me</CheckboxButton>
            </CheckboxField>
        </div>
    )
}
