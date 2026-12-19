import { Button, Menu, MenuTrigger, Popover } from '@ui-kit.ai/components'
import { LucideApple, LucideBanana, LucideCarrot, LucideLeafyGreen, LucideMenu } from 'lucide-react'

export default function MenuDefault() {
    return (
        <MenuTrigger defaultOpen>
            <Button
                className='px-2'
                isIcon
                variant='secondary'
            >
                <LucideMenu />
            </Button>
            <Popover placement='right'>
                <Menu
                    items={[
                        { icon: <LucideApple />, id: 'apple', textValue: 'Apple' },
                        { icon: <LucideBanana />, id: 'banana', textValue: 'Banana' },
                        { icon: <LucideCarrot />, id: 'carrot', textValue: 'Carrot' },
                        { icon: <LucideLeafyGreen />, id: 'spinach', textValue: 'Spinach' },
                    ]}
                />
            </Popover>
        </MenuTrigger>
    )
}
