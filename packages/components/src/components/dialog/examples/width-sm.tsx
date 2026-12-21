'use client'

import {
    Button,
    Dialog,
    DialogCloseButton,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@ui-kit.ai/components'

export default function DialogWidthSm() {
    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <Dialog width='sm'>
                <DialogHeader>
                    <DialogTitle>Delete account</DialogTitle>
                    <DialogCloseButton />
                </DialogHeader>
                <DialogContent>
                    <p>
                        <b>This action cannot be undone.</b> All of your account data will be
                        permanently deleted.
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
        </div>
    )
}
