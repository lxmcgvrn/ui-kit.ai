import { Input } from '@ui-kit.ai/components'

export default function InputInvalid() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <Input
                aria-invalid
                placeholder='This is a placeholder'
            />
        </div>
    )
}
