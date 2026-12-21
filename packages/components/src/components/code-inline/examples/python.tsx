import { CodeInline } from '@ui-kit.ai/components'

export default function CodeInlinePython() {
    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <CodeInline language='python'>greeting = "Hello"</CodeInline>
        </div>
    )
}
