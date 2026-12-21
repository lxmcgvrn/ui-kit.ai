import { CheckboxButton, CheckboxField } from '@ui-kit.ai/components'

export default function CheckboxFieldIsIndeterminate() {
    return (
        <CheckboxField isIndeterminate>
            <CheckboxButton>Remember me</CheckboxButton>
        </CheckboxField>
    )
}
