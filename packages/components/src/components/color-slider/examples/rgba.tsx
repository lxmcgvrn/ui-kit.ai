import { ColorSlider } from '@ui-kit.ai/components'

export default function ColorSliderRGBA() {
    return (
        <div
            className='flex w-full max-w-sm flex-col gap-4'
            data-example-layout
        >
            <ColorSlider
                channel='red'
                defaultValue='#5B5BD6'
            />
            <ColorSlider
                channel='green'
                defaultValue='#5B5BD6'
            />
            <ColorSlider
                channel='blue'
                defaultValue='#5B5BD6'
            />
            <ColorSlider
                channel='alpha'
                defaultValue='#5B5BD6'
            />
        </div>
    )
}
