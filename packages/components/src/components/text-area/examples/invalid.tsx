import { TextArea } from '@ui-kit.ai/components'

export default function TextAreaInvalid() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <TextArea
                aria-invalid
                placeholder='What changed in this release?'
            />
        </div>
    )
}
