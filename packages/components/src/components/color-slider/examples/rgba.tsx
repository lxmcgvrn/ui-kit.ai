import { ColorSlider } from '@ui-kit.ai/components'

export default function ColorSliderRGBA() {
    return (
        <div
            className='m-auto flex w-full flex-col gap-4'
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
