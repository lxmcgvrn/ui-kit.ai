import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@ui-kit.ai/components'

export default function DialogWidthMd() {
    return (
        <Dialog width='md'>
            <DialogHeader>
                <DialogTitle>Account deleted</DialogTitle>
            </DialogHeader>
            <DialogContent>You can close this window.</DialogContent>
        </Dialog>
    )
}
