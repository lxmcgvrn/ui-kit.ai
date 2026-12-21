import { Button, Card, CardBody, CardFooter, CardHeader, CardTitle } from '@ui-kit.ai/components'

export default function CardCustomClassName() {
    return (
        <div
            className='m-auto w-full max-w-lg'
            data-example-layout
        >
            <Card>
                <CardHeader>
                    <CardTitle>Card title</CardTitle>
                </CardHeader>
                <CardBody>
                    This is the card body content. Lorem ipsum dolor sit amet, consectetur
                    adipiscing elit, sed do eiusmod tempor incididunt ut labore.
                </CardBody>
                <CardFooter className='flex justify-end gap-2'>
                    <Button variant='secondary'>Secondary</Button>
                    <Button variant='primary'>Primary</Button>
                </CardFooter>
            </Card>
        </div>
    )
}
