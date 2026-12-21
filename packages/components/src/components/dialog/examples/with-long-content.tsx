'use client'

import {
    Button,
    Dialog,
    DialogCloseButton,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogModal,
    DialogModalOverlay,
    DialogTitle,
    DialogTrigger,
} from '@ui-kit.ai/components'

export default function DialogWithLongContent() {
    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <DialogTrigger>
                <Button className='error'>Delete account</Button>
                <DialogModalOverlay>
                    <DialogModal>
                        <Dialog>
                            <DialogHeader>
                                <DialogTitle>Delete account</DialogTitle>
                                <DialogCloseButton />
                            </DialogHeader>
                            <DialogContent>
                                <p className='mb-2'>
                                    Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque
                                    faucibus ex sapien vitae pellentesque sem placerat. In id cursus
                                    mi pretium tellus duis convallis. Tempus leo eu aenean sed diam
                                    urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum
                                    egestas. Iaculis massa nisl malesuada lacinia integer nunc
                                    posuere. Ut hendrerit semper vel class aptent taciti sociosqu.
                                    Ad litora torquent per conubia nostra inceptos himenaeos.
                                </p>
                                <p className='mb-2'>
                                    Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque
                                    faucibus ex sapien vitae pellentesque sem placerat. In id cursus
                                    mi pretium tellus duis convallis. Tempus leo eu aenean sed diam
                                    urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum
                                    egestas. Iaculis massa nisl malesuada lacinia integer nunc
                                    posuere. Ut hendrerit semper vel class aptent taciti sociosqu.
                                    Ad litora torquent per conubia nostra inceptos himenaeos.
                                </p>
                                <p className='mb-2'>
                                    Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque
                                    faucibus ex sapien vitae pellentesque sem placerat. In id cursus
                                    mi pretium tellus duis convallis. Tempus leo eu aenean sed diam
                                    urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum
                                    egestas. Iaculis massa nisl malesuada lacinia integer nunc
                                    posuere. Ut hendrerit semper vel class aptent taciti sociosqu.
                                    Ad litora torquent per conubia nostra inceptos himenaeos.
                                </p>
                            </DialogContent>
                            <DialogFooter>
                                <Button
                                    className='ml-auto'
                                    slot='close'
                                    variant='secondary'
                                >
                                    Cancel
                                </Button>
                                <Button
                                    className='error'
                                    onPress={() => alert('Confirmed')}
                                    type='submit'
                                >
                                    Confirm
                                </Button>
                            </DialogFooter>
                        </Dialog>
                    </DialogModal>
                </DialogModalOverlay>
            </DialogTrigger>
        </div>
    )
}
