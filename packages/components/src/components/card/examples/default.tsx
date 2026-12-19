import { Button, Card, CardBody, CardFooter, CardHeader, CardTitle } from '@ui-kit.ai/components'

export default function CardDefault() {
    return (
        <Card className='w-full max-w-lg'>
            <CardHeader>
                <CardTitle>Weekly report</CardTitle>
            </CardHeader>
            <CardBody>A summary of your orders, sent every Monday.</CardBody>
            <CardFooter className='flex justify-end gap-2'>
                <Button variant='secondary'>Unsubscribe</Button>
                <Button variant='primary'>Preview</Button>
            </CardFooter>
        </Card>
    )
}
