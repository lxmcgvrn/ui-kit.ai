import { Button, Card, CardBody, CardFooter, CardHeader, CardTitle } from '@ui-kit.ai/components'

export default function CardDefault() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <Card>
                <CardHeader>
                    <CardTitle>Theme</CardTitle>
                </CardHeader>
                <CardBody>
                    The colors come from a Tailwind CSS theme, which you can change in the theme
                    editor. Choose a color, and you get a light and a dark mode, ready to use.
                </CardBody>
                <CardFooter className='flex justify-end gap-2'>
                    <Button variant='secondary'>Learn more</Button>
                    <Button variant='primary'>Open editor</Button>
                </CardFooter>
            </Card>
        </div>
    )
}
