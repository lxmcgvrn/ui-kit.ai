import { Disclosure, DisclosureButton, DisclosurePanel } from '@ui-kit.ai/components'

export default function DisclosureDefault() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <Disclosure defaultExpanded>
                <DisclosureButton>What&apos;s included?</DisclosureButton>
                <DisclosurePanel>
                    <p>
                        More than 40 React components: buttons, forms, menus, tables, dialogs, code
                        blocks and a chat, in light and dark mode. Each one is documented, with
                        examples to copy.
                    </p>
                </DisclosurePanel>
            </Disclosure>
        </div>
    )
}
