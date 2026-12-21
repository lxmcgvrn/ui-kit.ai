import { Input } from '@ui-kit.ai/components'

export default function InputBorderless() {
    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <Input
                isBorderless
                placeholder='This is a placeholder'
            />
        </div>
    )
}
