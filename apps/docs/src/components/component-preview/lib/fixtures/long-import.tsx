import { Card, CardBody, CardFooter, CardHeader, CardTitle } from '@ui-kit.ai/components'

export default function LongImport() {
    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <Card>
                <CardHeader>
                    <CardTitle>Title</CardTitle>
                </CardHeader>
                <CardBody>Body</CardBody>
                <CardFooter>Footer</CardFooter>
            </Card>
        </div>
    )
}
