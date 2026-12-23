import {
    Dialog,
    DialogCloseButton,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@ui-kit.ai/components'

export default function DialogWidthSm() {
    return (
        <Dialog width='sm'>
            <DialogHeader>
                <DialogTitle>About ui-kit.ai</DialogTitle>
                <DialogCloseButton />
            </DialogHeader>
            <DialogContent>
                ui-kit.ai is an open source React component library for building rich AI apps. It
                includes everything from buttons and forms to tables and chat, ready to use.
            </DialogContent>
        </Dialog>
    )
}
