import { ColorSwatch } from '@ui-kit.ai/components'

export default function ColorSwatchCustomSize() {
    return (
        <div
            className='m-auto flex items-center gap-2'
            data-example-layout
        >
            <ColorSwatch
                className='size-16'
                color='#3E63DD'
            />
            <ColorSwatch
                className='size-16'
                color='#E54666'
            />
            <ColorSwatch
                className='size-16'
                color='#29A383'
            />
            <ColorSwatch
                className='size-16'
                color='#FFC53D'
            />
        </div>
    )
}
