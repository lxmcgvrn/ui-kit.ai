import { Card, CardBody, CardHeader, CardTitle, CopyButton, Link } from '@ui-kit.ai/components'

export default function CardLinked() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <Card className='hover:border-md-contrast transition-colors'>
                <CardHeader>
                    <CardTitle>
                        {/* A link's name is all of the text in it, so link only the title. */}
                        {/* Card is `relative`, so the `after` element fills it, and makes it all clickable. */}
                        <Link
                            className='after:absolute after:inset-0'
                            href='#'
                        >
                            Installation
                        </Link>
                    </CardTitle>
                    {/* `relative` puts the button above the `after` element, so it can still be pressed. */}
                    <CopyButton
                        className='relative'
                        value='npm i @ui-kit.ai/components'
                    />
                </CardHeader>
                <CardBody>Install the package, then set up Tailwind CSS.</CardBody>
            </Card>
        </div>
    )
}
