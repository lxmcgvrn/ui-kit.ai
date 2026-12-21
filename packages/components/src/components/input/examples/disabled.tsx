import { Input } from '@ui-kit.ai/components'

export default function InputDisabled() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <Input
                aria-disabled
                placeholder='This is a placeholder'
            />
        </div>
    )
}
