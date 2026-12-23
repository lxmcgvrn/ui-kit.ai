import { TextArea } from '@ui-kit.ai/components'

export default function TextAreaDisabled() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <TextArea
                disabled
                placeholder='What changed in this release?'
            />
        </div>
    )
}
