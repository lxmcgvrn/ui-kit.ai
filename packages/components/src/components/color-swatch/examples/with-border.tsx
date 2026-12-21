import { ColorSwatch } from '@ui-kit.ai/components'

export default function ColorSwatchWithBorder() {
    return (
        <div
            className='m-auto flex items-center gap-2'
            data-example-layout
        >
            <ColorSwatch
                className='border-2 border-current'
                color='#3E63DD'
            />
            <ColorSwatch
                className='border-2 border-current'
                color='#E54666'
            />
            <ColorSwatch
                className='border-2 border-current'
                color='#29A383'
            />
            <ColorSwatch
                className='border-2 border-current'
                color='#FFC53D'
            />
        </div>
    )
}
