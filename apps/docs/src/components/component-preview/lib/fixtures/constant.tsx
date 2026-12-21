import { CopyButton } from '@ui-kit.ai/components'

const COMMAND = 'npm i @ui-kit.ai/components'

export default function Constant() {
    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <CopyButton value={COMMAND} />
        </div>
    )
}
