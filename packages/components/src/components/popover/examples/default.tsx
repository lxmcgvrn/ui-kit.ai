import { Button, DialogTrigger, Heading, Popover, PopoverDialog } from '@ui-kit.ai/components'

export default function PopoverDefault() {
    return (
        <DialogTrigger>
            <Button>Get help</Button>
            <Popover showArrow>
                <PopoverDialog>
                    <Heading
                        className='mb-2 text-base'
                        level={3}
                        slot='title'
                    >
                        Help
                    </Heading>
                    <p className='text-sm'>Search the docs, or open an issue on GitHub.</p>
                </PopoverDialog>
            </Popover>
        </DialogTrigger>
    )
}
