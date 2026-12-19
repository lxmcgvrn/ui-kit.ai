import { Link } from '@ui-kit.ai/components'
import { ExternalLinkIcon } from 'lucide-react'

export default function LinkWithIcon() {
    return (
        <Link
            className='flex items-center gap-1'
            href='#'
        >
            Learn more
            <ExternalLinkIcon className='size-4' />
        </Link>
    )
}
