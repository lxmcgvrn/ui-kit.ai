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
            <Button variant='secondary'>About ui-kit.ai</Button>
            <DialogModalOverlay>
                <DialogModal>
                    <Dialog>
                        <DialogHeader>
                            <DialogTitle>About ui-kit.ai</DialogTitle>
                            <DialogCloseButton />
                        </DialogHeader>
                        <DialogContent className='flex flex-col gap-4'>
                            {Array.from({ length: 20 }, (_, index) => (
                                <p key={index}>
                                    ui-kit.ai is an open source React component library for building
                                    rich AI apps. It includes everything from buttons and forms to
                                    tables and chat, ready to use.
                                </p>
                            ))}
                        </DialogContent>
                        <DialogFooter className='justify-end'>
                            <Button
                                slot='close'
                                variant='secondary'
                            >
                                Close
                            </Button>
                        </DialogFooter>
                    </Dialog>
                </DialogModal>
            </DialogModalOverlay>
        </DialogTrigger>
    )
}
