import { Link } from '@ui-kit.ai/components'

export default function LinkInText() {
    return (
        <p>
            To get started, read the{' '}
            <Link
                className='underline'
                href='#'
            >
                installation guide
            </Link>
            .
        </p>
    )
}
