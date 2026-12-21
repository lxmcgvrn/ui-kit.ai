import { ColorSlider } from '@ui-kit.ai/components'

export default function ColorSliderDisabledSlider() {
    return (
        <div
            className='m-auto'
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
