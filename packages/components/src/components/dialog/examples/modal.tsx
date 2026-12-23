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

export default function DialogModalExample() {
    return (
        <DialogTrigger>
            <Button intent='error'>Delete account</Button>
            <DialogModalOverlay>
                <DialogModal>
                    <Dialog>
                        <DialogHeader>
                            <DialogTitle>Delete account</DialogTitle>
                            <DialogCloseButton />
                        </DialogHeader>
                        <DialogContent>
                            <p>
                                <b>This action cannot be undone.</b> All of your data will be
                                permanently deleted, and you will be signed out.
                            </p>
                        </DialogContent>
                        <DialogFooter className='justify-end'>
                            <Button
                                slot='close'
                                variant='secondary'
                            >
                                Cancel
                            </Button>
                            <Button
                                intent='error'
                                slot='close'
                            >
                                Delete
                            </Button>
                        </DialogFooter>
                    </Dialog>
                </DialogModal>
            </DialogModalOverlay>
        </DialogTrigger>
    )
}
