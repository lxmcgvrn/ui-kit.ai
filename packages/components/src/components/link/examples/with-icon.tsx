import { IconExternalLink } from '@tabler/icons-react'
import { Link } from '@ui-kit.ai/components'

export default function LinkWithIcon() {
    return (
        <Link
            className='flex items-center gap-1'
            href='#'
        >
            Learn more
            <IconExternalLink className='h-4 w-4' />
        </Link>
    )
}
