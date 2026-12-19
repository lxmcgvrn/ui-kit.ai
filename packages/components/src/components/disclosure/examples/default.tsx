import { Disclosure, DisclosureButton, DisclosurePanel } from '@ui-kit.ai/components'

export default function DisclosureDefault() {
    return (
        <Disclosure defaultExpanded>
            <DisclosureButton>Delivery</DisclosureButton>
            <DisclosurePanel>
                <p>Orders arrive within three working days.</p>
            </DisclosurePanel>
        </Disclosure>
    )
}
