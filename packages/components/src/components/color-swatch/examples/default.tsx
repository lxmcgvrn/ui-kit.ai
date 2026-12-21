import { ColorSwatch } from '@ui-kit.ai/components'

export default function ColorSwatchDefault() {
    return (
        <div
            className='m-auto flex items-center gap-2'
            data-example-layout
        >
            <ColorSwatch color='#3E63DD' />
            <ColorSwatch color='#E54666' />
            <ColorSwatch color='#29A383' />
            <ColorSwatch color='#FFC53D' />
        </div>
    )
}
