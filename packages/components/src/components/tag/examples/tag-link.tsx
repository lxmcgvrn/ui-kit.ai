import { TagLink } from '@ui-kit.ai/components'

export default function TagTagLink() {
    return (
        <div
            className='m-auto grid grid-cols-4 gap-4'
            data-example-layout
        >
            <TagLink className='capitalize'>default</TagLink>
            <TagLink
                className='capitalize'
                intent='success'
            >
                success
            </TagLink>
            <TagLink
                className='capitalize'
                intent='warning'
            >
                warning
            </TagLink>
            <TagLink
                className='capitalize'
                intent='error'
            >
                error
            </TagLink>
            <TagLink
                className='capitalize'
                variant='solid'
            >
                default
            </TagLink>
            <TagLink
                className='capitalize'
                intent='success'
                variant='solid'
            >
                success
            </TagLink>
            <TagLink
                className='capitalize'
                intent='warning'
                variant='solid'
            >
                warning
            </TagLink>
            <TagLink
                className='capitalize'
                intent='error'
                variant='solid'
            >
                error
            </TagLink>
        </div>
    )
}
