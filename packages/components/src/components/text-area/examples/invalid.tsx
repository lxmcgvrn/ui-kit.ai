import { TextArea } from '@ui-kit.ai/components'

export default function TextAreaInvalid() {
    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <TextArea
                aria-invalid
                placeholder='This is a placeholder'
            />
        </div>
    )
}
