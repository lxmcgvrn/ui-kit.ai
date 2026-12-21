import { Avatar } from '@ui-kit.ai/components'

export default function AvatarSquareWithImage() {
    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <Avatar
                name='Alex McGovern'
                src='/alex.jpeg'
                variant='square'
            />
        </div>
    )
}
