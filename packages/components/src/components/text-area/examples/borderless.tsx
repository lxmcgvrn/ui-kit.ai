import { TextArea } from '@ui-kit.ai/components'

export default function TextAreaBorderless() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <TextArea
                isBorderless
                placeholder='This is a placeholder'
            />
        </div>
    )
}
