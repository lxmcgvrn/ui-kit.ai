import { Tag } from '@ui-kit.ai/components'

export default function TagDefault() {
    return (
        <div
            className='m-auto grid grid-cols-4 gap-4'
            data-example-layout
        >
            <Tag className='capitalize'>default</Tag>
            <Tag
                className='capitalize'
                intent='success'
            >
                success
            </Tag>
            <Tag
                className='capitalize'
                intent='warning'
            >
                warning
            </Tag>
            <Tag
                className='capitalize'
                intent='error'
            >
                error
            </Tag>
            <Tag
                className='capitalize'
                variant='solid'
            >
                default
            </Tag>
            <Tag
                className='capitalize'
                intent='success'
                variant='solid'
            >
                success
            </Tag>
            <Tag
                className='capitalize'
                intent='warning'
                variant='solid'
            >
                warning
            </Tag>
            <Tag
                className='capitalize'
                intent='error'
                variant='solid'
            >
                error
            </Tag>
        </div>
    )
}
