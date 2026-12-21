import { ColorSlider } from '@ui-kit.ai/components'

export default function ColorSliderDisabledSlider() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <ColorSlider
                channel='alpha'
                defaultValue='#5B5BD6'
                isDisabled
            />
        </div>
    )
}
