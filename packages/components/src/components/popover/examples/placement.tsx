import { Button, DialogTrigger, Popover, PopoverDialog } from '@ui-kit.ai/components'

export default function PopoverPlacement() {
    return (
        <DialogTrigger>
            <Button>Help</Button>
            <Popover placement='right'>
                <PopoverDialog aria-label='Help'>
                    For help accessing your account, please contact support.
                </PopoverDialog>
            </Popover>
        </DialogTrigger>
    )
}
