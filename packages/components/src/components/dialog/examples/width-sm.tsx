import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@ui-kit.ai/components'

export default function DialogWidthSm() {
    return (
        <Dialog width='sm'>
            <DialogHeader>
                <DialogTitle>Account deleted</DialogTitle>
            </DialogHeader>
            <DialogContent>You can close this window.</DialogContent>
        </Dialog>
    )
}
