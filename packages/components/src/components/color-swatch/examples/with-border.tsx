import { ColorSwatch } from '@ui-kit.ai/components'

export default function ColorSwatchWithBorder() {
    return (
        <div className='flex items-center gap-2'>
            <ColorSwatch
                className='border-2'
                color='#3E63DD'
            />
            <ColorSwatch
                className='border-2'
                color='#E54666'
            />
            <ColorSwatch
                className='border-2'
                color='#29A383'
            />
            <ColorSwatch
                className='border-2'
                color='#FFC53D'
            />
        </div>
    )
}
