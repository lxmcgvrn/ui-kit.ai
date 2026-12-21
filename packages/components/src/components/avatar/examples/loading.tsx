import { Avatar } from '@ui-kit.ai/components'

export default function AvatarLoading() {
    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <Avatar
                isLoading
                name='Alex McGovern'
            />
        </div>
    )
}
