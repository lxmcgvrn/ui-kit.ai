import { Disclosure, DisclosureButton, DisclosurePanel } from '@ui-kit.ai/components'

export default function DisclosureDefault() {
    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <Disclosure defaultExpanded>
                <DisclosureButton>Toggle Content</DisclosureButton>
                <DisclosurePanel>
                    <p>This is the content inside the disclosure panel.</p>
                </DisclosurePanel>
            </Disclosure>
        </div>
    )
}
