import {
    Button,
    Card,
    CardBody,
    CardFooter,
    CardHeader,
    CardTitle,
    Form,
    Input,
    Label,
    TextField,
} from '@ui-kit.ai/components'

export default function CardWithForm() {
    return (
        <Card className='w-full max-w-sm'>
            <CardHeader>
                <CardTitle>Invite a maintainer</CardTitle>
            </CardHeader>
            <CardBody>
                <Form id='invite'>
                    <TextField
                        isRequired
                        name='username'
                    >
                        <Label>Username</Label>
                        <Input />
                    </TextField>
                    <TextField
                        isRequired
                        name='email'
                        type='email'
                    >
                        <Label>Email address</Label>
                        <Input />
                    </TextField>
                </Form>
            </CardBody>
            <CardFooter className='flex justify-end'>
                <Button
                    form='invite'
                    type='submit'
                    variant='primary'
                >
                    Send invite
                </Button>
            </CardFooter>
        </Card>
    )
}
