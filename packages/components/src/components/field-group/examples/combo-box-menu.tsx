import { IconCloudDownload, IconDots, IconFileImport, IconFolderPlus } from '@tabler/icons-react'
import {
    Button,
    ComboBox,
    ComboBoxButton,
    ComboBoxFieldGroup,
    ComboBoxInput,
    FieldGroup,
    FieldGroupSegment,
    Menu,
    MenuTrigger,
    Popover,
} from '@ui-kit.ai/components'

export default function FieldGroupComboBoxMenu() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <FieldGroup>
                <FieldGroupSegment className='flex-1'>
                    <ComboBox
                        aria-label='Project'
                        items={[
                            { id: 'paperkite', textValue: 'paperkite' },
                            { id: 'quiltdb', textValue: 'quiltdb' },
                            { id: 'tidewater-cli', textValue: 'tidewater-cli' },
                        ]}
                    >
                        <ComboBoxFieldGroup>
                            <ComboBoxInput placeholder='Search projects...' />
                            <ComboBoxButton />
                        </ComboBoxFieldGroup>
                    </ComboBox>
                </FieldGroupSegment>
                <FieldGroupSegment>
                    <MenuTrigger>
                        <Button
                            aria-label='More'
                            isIcon
                            variant='tertiary'
                        >
                            <IconDots />
                        </Button>
                        <Popover placement='bottom end'>
                            <Menu
                                items={[
                                    {
                                        icon: <IconFolderPlus />,
                                        id: 'new',
                                        textValue: 'New project',
                                    },
                                    {
                                        icon: <IconFileImport />,
                                        id: 'import',
                                        textValue: 'Import project',
                                    },
                                    {
                                        icon: <IconCloudDownload />,
                                        id: 'clone',
                                        textValue: 'Clone repository',
                                    },
                                ]}
                            />
                        </Popover>
                    </MenuTrigger>
                </FieldGroupSegment>
            </FieldGroup>
        </div>
    )
}
