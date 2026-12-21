import { CodeInline } from '@ui-kit.ai/components'

export default function CodeInlineRust() {
    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <CodeInline language='rust'>let greeting = "Hello";</CodeInline>
        </div>
    )
}
