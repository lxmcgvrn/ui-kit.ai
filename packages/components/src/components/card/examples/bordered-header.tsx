import { Button, Card, CardBody, CardHeader, CardTitle } from '@ui-kit.ai/components'

export default function CardBorderedHeader() {
    return (
        <div
            className='m-auto w-full max-w-lg'
            data-example-layout
        >
            <Card>
                <CardHeader variant='bordered'>
                    <CardTitle>Card title</CardTitle>
                    <Button variant='tertiary'>Edit</Button>
                </CardHeader>
                <CardBody>
                    This is the card body content. Lorem ipsum dolor sit amet, consectetur
                    adipiscing elit, sed do eiusmod tempor incididunt ut labore.
                </CardBody>
            </Card>
        </div>
    )
}
