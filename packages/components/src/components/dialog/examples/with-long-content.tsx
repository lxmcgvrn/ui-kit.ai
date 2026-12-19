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
                            {'All of your data will be permanently deleted. '.repeat(50)}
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
