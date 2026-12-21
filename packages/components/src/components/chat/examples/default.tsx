import { Chat, ChatMessage } from '@ui-kit.ai/components'

export default function ChatDefault() {
    return (
        <div
            className='m-auto mx-auto max-w-3xl p-4'
            data-example-layout
        >
            <Chat>
                <ChatMessage
                    content='Hello'
                    id='msg-1'
                    origin='us'
                />
                <ChatMessage
                    content='Hi, how can I help?'
                    id='msg-2'
                    origin='them'
                />
            </Chat>
        </div>
    )
}
