import { TextArea } from '@ui-kit.ai/components'

export default function TextAreaBorderless() {
    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <TextArea
                isBorderless
                placeholder='This is a placeholder'
            />
        </div>
    )
}
