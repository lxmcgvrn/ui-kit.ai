import { CheckboxButton, CheckboxField } from '@ui-kit.ai/components'

export default function CheckboxFieldIsInvalid() {
    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <CheckboxField isInvalid>
                <CheckboxButton>Remember me</CheckboxButton>
            </CheckboxField>
        </div>
    )
}
