import { Input } from '@ui-kit.ai/components'

export default function InputBorderless() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <Input
                isBorderless
                placeholder='This is a placeholder'
            />
        </div>
    )
}
