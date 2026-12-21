import { CodeInline } from '@ui-kit.ai/components'

export default function CodeInlineTypeScript() {
    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <CodeInline language='typescript'>const greeting: string = "Hello"</CodeInline>
        </div>
    )
}
