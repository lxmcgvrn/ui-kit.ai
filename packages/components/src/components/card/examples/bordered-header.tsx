import { Button, Card, CardBody, CardHeader, CardTitle } from '@ui-kit.ai/components'

export default function CardBorderedHeader() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <Card>
                <CardHeader variant='bordered'>
                    <CardTitle>Accessibility</CardTitle>
                    <Button variant='tertiary'>Learn more</Button>
                </CardHeader>
                <CardBody>
                    Interactive components are built on React Aria, so they work with a keyboard, a
                    mouse, a touchscreen and a screen reader. Keyboard focus is easy to see.
                </CardBody>
            </Card>
        </div>
    )
}
