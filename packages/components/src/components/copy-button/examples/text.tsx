import { CopyButton } from '@ui-kit.ai/components'

export default function CopyButtonText() {
    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <CopyButton value='npm i @ui-kit.ai/components'>Copy command</CopyButton>
        </div>
    )
}
