import { CodeInline } from '@ui-kit.ai/components'

export default function CodeInlineDefault() {
    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <CodeInline language='typescript'>console.log("Hello")</CodeInline>
        </div>
    )
}
