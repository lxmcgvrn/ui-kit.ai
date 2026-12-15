import { Chat, ChatMessage } from '@ui-kit.ai/components'
import { useEffect, useState } from 'react'

const reply = 'Hi, how can I help?'

export default function ChatDefault() {
    const [streamed, setStreamed] = useState('')

    useEffect(() => {
        let index = 0
        const interval = setInterval(() => {
            if (index <= reply.length) {
                setStreamed(reply.substring(0, index))
                index++
            } else {
                clearInterval(interval)
            }
        }, 100)

        return () => {
            clearInterval(interval)
        }
    }, [])

    return (
        <Chat className='mx-auto max-w-3xl p-4'>
            <ChatMessage
                content='Hello'
                id='msg-1'
                origin='us'
            />
            <ChatMessage
                content={streamed}
                id='msg-2'
                origin='them'
            />
        </Chat>
    )
}
