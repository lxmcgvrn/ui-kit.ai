import { ColorSlider } from '@ui-kit.ai/components'

export default function ColorSliderDefault() {
    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <ColorSlider
                channel='alpha'
                defaultValue='#5B5BD6'
            />
        </div>
    )
}
