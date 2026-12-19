'use client'

import {
    Card,
    CardBody,
    CardFooter,
    CardHeader,
    CardTitle,
    Form,
    FormSubmitButton,
    FormTextField,
    Input,
    Label,
} from '@ui-kit.ai/components'

export default function CardWithForm() {
    return (
        <Card className='w-full max-w-lg'>
            <Form onSubmit={() => {}}>
                <CardHeader>
                    <CardTitle>Subscribe to the newsletter</CardTitle>
                </CardHeader>
                <CardBody>
                    <FormTextField
                        name='email'
                        type='email'
                    >
                        <Label>Email</Label>
                        <Input />
                    </FormTextField>
                </CardBody>
                <CardFooter className='justify-end'>
                    <FormSubmitButton>Subscribe</FormSubmitButton>
                </CardFooter>
            </Form>
        </Card>
    )
}
