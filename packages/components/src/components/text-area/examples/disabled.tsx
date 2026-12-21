import { TextArea } from '@ui-kit.ai/components'

export default function TextAreaDisabled() {
    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <TextArea
                aria-disabled
                placeholder='This is a placeholder'
            />
        </div>
    )
}
