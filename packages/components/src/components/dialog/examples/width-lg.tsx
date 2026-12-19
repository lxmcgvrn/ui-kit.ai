import {
    Dialog,
    DialogCloseButton,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@ui-kit.ai/components'

export default function DialogWidthLg() {
    return (
        <Dialog width='lg'>
            <DialogHeader>
                <DialogTitle>About ui-kit.ai</DialogTitle>
                <DialogCloseButton />
            </DialogHeader>
            <DialogContent>
                ui-kit.ai is an open source React component library for building AI apps. It has
                everything from buttons and forms to chat, ready to use.
            </DialogContent>
        </Dialog>
    )
}
