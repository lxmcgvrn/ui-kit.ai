import { Button, DialogTrigger, Heading, Popover, PopoverDialog } from '@ui-kit.ai/components'

export default function PopoverDefault() {
    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <DialogTrigger defaultOpen>
                <Button>Show popover</Button>
                <Popover showArrow>
                    <PopoverDialog>
                        <Heading
                            className='mb-2 text-base'
                            level={3}
                            slot='title'
                        >
                            Help
                        </Heading>
                        <p className='text-sm'>
                            For help accessing your account, please contact support.
                        </p>
                    </PopoverDialog>
                </Popover>
            </DialogTrigger>
        </div>
    )
}
