import { Card, CardBody, CardHeader, CardTitle, Link } from '@ui-kit.ai/components'

export default function CardLinked() {
    return (
        <Card className='hover:border-field transition-colors'>
            <CardHeader>
                <CardTitle className='overflow-visible'>
                    <Link
                        className='after:absolute after:inset-0'
                        href='#'
                    >
                        Weekly report
                    </Link>
                </CardTitle>
            </CardHeader>
            <CardBody>A summary of your orders, sent every Monday.</CardBody>
        </Card>
    )
}
