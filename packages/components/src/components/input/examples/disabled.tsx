import { Input } from '@ui-kit.ai/components'

export default function InputDisabled() {
    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <Input
                aria-disabled
                placeholder='This is a placeholder'
            />
        </div>
    )
}
