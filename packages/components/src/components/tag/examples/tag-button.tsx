import { TagButton } from '@ui-kit.ai/components'

export default function TagTagButton() {
    return (
        <div
            className='m-auto grid grid-cols-4 gap-4'
            data-example-layout
        >
            <TagButton className='capitalize'>default</TagButton>
            <TagButton
                className='capitalize'
                intent='success'
            >
                success
            </TagButton>
            <TagButton
                className='capitalize'
                intent='warning'
            >
                warning
            </TagButton>
            <TagButton
                className='capitalize'
                intent='error'
            >
                error
            </TagButton>
            <TagButton
                className='capitalize'
                variant='solid'
            >
                default
            </TagButton>
            <TagButton
                className='capitalize'
                intent='success'
                variant='solid'
            >
                success
            </TagButton>
            <TagButton
                className='capitalize'
                intent='warning'
                variant='solid'
            >
                warning
            </TagButton>
            <TagButton
                className='capitalize'
                intent='error'
                variant='solid'
            >
                error
            </TagButton>
        </div>
    )
}
