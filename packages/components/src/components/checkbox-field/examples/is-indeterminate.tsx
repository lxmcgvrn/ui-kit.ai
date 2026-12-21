import { CheckboxButton, CheckboxField } from '@ui-kit.ai/components'

export default function CheckboxFieldIsIndeterminate() {
    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <CheckboxField isIndeterminate>
                <CheckboxButton>Remember me</CheckboxButton>
            </CheckboxField>
        </div>
    )
}
