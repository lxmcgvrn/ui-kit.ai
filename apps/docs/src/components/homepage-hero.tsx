'use client'

import {
    IconArrowUp,
    IconClipboardCopy,
    IconPaperclip,
    IconPlus,
    IconThumbDown,
    IconThumbUp,
} from '@tabler/icons-react'
import { Button, Card, Input, TagButton, TextField } from '@ui-kit.ai/components'
import ChatDefault from '@ui-kit.ai/components/chat/examples/default'
import { type ReactNode, useEffect, useState } from 'react'
import { twMerge } from 'tailwind-variants'

export function HomepageHero({ className }: { className?: string }) {
    const [parallaxChat, parallaxControls, parallaxTextArea] = useParallaxTilt([0.2, 0.25, 0.2], 25)

    return (
        <div
            className={twMerge(
                'relative w-[360px] h-[180px]', // dots overlay
                'after:absolute after:inset-[-75%] after:-z-10',
                'after:bg-[radial-gradient(var(--theme-info-border-field-hover)_1px,transparent_1px)]',
                'after:bg-size-[16px_16px]',
                'after:mask-[radial-gradient(ellipse_50%_50%_at_50%_50%,#000_30%,transparent_150%)]',
                className
            )}
        >
            <ParallaxTiltContainer
                className='origin-center'
                rotateX={parallaxControls?.[0]}
                rotateY={parallaxControls?.[1]}
            >
                <ChatMessages />
            </ParallaxTiltContainer>
            <ParallaxTiltContainer
                className='origin-bottom-right absolute bottom-[90%] left-[-10%]'
                rotateX={parallaxChat?.[0]}
                rotateY={parallaxChat?.[1]}
            >
                <ChatReactionControls />
            </ParallaxTiltContainer>
            <ParallaxTiltContainer
                className='origin-top-left absolute w-full top-[90%] right-[-50%]'
                rotateX={parallaxTextArea?.[0]}
                rotateY={parallaxTextArea?.[1]}
            >
                <ChatTextArea />
            </ParallaxTiltContainer>
        </div>
    )
}

function ChatMessages() {
    return (
        <Card className='bg-base-raised/50 backdrop-blur-3xl w-[360px] h-[180px] p-4 shadow-xl'>
            <ChatDefault />
        </Card>
    )
}

function ChatReactionControls() {
    return (
        <Card className='flex gap-2 p-1 rounded-lg shadow-2xl bg-tint-hi-contrast/50 backdrop-blur-3xl w-min'>
            <Button
                excludeFromTabOrder
                isIcon
                variant='tertiary'
            >
                <IconClipboardCopy />
            </Button>
            <Button
                excludeFromTabOrder
                isIcon
                variant='tertiary'
            >
                <IconThumbUp />
            </Button>
            <Button
                excludeFromTabOrder
                isIcon
                variant='tertiary'
            >
                <IconThumbDown />
            </Button>
        </Card>
    )
}

function ChatTextArea() {
    return (
        <Card className='max-w-64 bg-tint-hi-contrast/50 backdrop-blur-sm w-full shadow-2xl px-3 py-2 rounded-2xl'>
            <TextField
                aria-label='AI chat input'
                excludeFromTabOrder
                isReadOnly
            >
                <Input
                    className='mb-2 px-0'
                    isBorderless
                    placeholder='Ask anything...'
                />
            </TextField>
            <div className='flex gap-2'>
                <TagButton
                    className='bg-base-raised/20 w-6 px-1.5'
                    excludeFromTabOrder
                >
                    <IconPlus />
                </TagButton>
                <TagButton
                    className='bg-base-raised/20 w-6 px-1.5'
                    excludeFromTabOrder
                >
                    <IconPaperclip />
                </TagButton>
                <Button
                    className='px-1 py-px ml-auto rounded-full'
                    excludeFromTabOrder
                    isIcon
                >
                    <IconArrowUp />
                </Button>
            </div>
        </Card>
    )
}

function ParallaxTiltContainer({
    children,
    className,
    rotateX = 0,
    rotateY = 0,
}: {
    children: ReactNode
    className?: string
    rotateX?: number
    rotateY?: number
}) {
    return (
        <div
            className={twMerge('will-change-transform w-full', className)}
            style={{
                transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1, 1, 1)`,
            }}
        >
            {children}
        </div>
    )
}

function useParallaxTilt(factors: number[], sensitivity: number = 20) {
    const [rotations, setRotations] = useState(() => factors.map((): [number, number] => [0, 0]))

    useEffect(() => {
        function handleMouseMove(event: MouseEvent) {
            const x = (event.clientX / window.innerWidth) * 2 - 1
            const y = (event.clientY / window.innerHeight) * 2 - 1

            setRotations(
                factors.map((factor) => [-y * factor * sensitivity, x * factor * sensitivity])
            )
        }

        window.addEventListener('mousemove', handleMouseMove)

        return () => {
            window.removeEventListener('mousemove', handleMouseMove)
        }
    }, [factors, sensitivity])

    return rotations
}
