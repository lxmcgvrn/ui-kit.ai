import { Button, Card, CardBody, CardHeader, CardTitle } from '@ui-kit.ai/components'

export default function CardBorderedHeader() {
    return (
        <Card className='w-full max-w-lg'>
            <CardHeader variant='bordered'>
                <CardTitle>Weekly report</CardTitle>
                <Button variant='tertiary'>Edit</Button>
            </CardHeader>
            <CardBody>A summary of your orders, sent every Monday.</CardBody>
        </Card>
    )
}
