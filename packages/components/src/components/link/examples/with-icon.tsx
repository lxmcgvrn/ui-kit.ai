import { IconExternalLink } from '@tabler/icons-react'
import { Link } from '@ui-kit.ai/components'

export default function LinkWithIcon() {
    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <Link
                className='flex items-center gap-1'
                href='#'
            >
                Learn more
                <IconExternalLink className='size-4' />
            </Link>
        </div>
    )
}
