import { Link } from '@ui-kit.ai/components'

export default function LinkCustomStyling() {
    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <Link
                className='error text-lo-contrast underline'
                href='#'
            >
                Learn more
            </Link>
        </div>
    )
}
