import { IconApple, IconBanana, IconCarrot, IconLeaf, IconMenu2 } from '@tabler/icons-react'
import { Button, Menu, MenuTrigger, Popover } from '@ui-kit.ai/components'

export default function MenuDefault() {
    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <MenuTrigger defaultOpen>
                <Button
                    className='px-2'
                    isIcon
                    variant='secondary'
                >
                    <IconMenu2 />
                </Button>
                <Popover placement='right'>
                    <Menu
                        items={[
                            { icon: <IconApple />, id: 'apple', textValue: 'Apple' },
                            { icon: <IconBanana />, id: 'banana', textValue: 'Banana' },
                            { icon: <IconCarrot />, id: 'carrot', textValue: 'Carrot' },
                            { icon: <IconLeaf />, id: 'spinach', textValue: 'Spinach' },
                        ]}
                    />
                </Popover>
            </MenuTrigger>
        </div>
    )
}
