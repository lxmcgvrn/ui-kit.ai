'use client'

import { Button, Card, Input, TagButton, TextField } from '@ui-kit.ai/components'
import ChatDefault from '@ui-kit.ai/components/chat/examples/default'
import {
    LucideArrowUp,
    LucideClipboardCopy,
    LucidePaperclip,
    LucidePlus,
    LucideThumbsDown,
    LucideThumbsUp,
} from 'lucide-react'
import { type ReactNode, useEffect, useState } from 'react'
import { tv, twMerge } from 'tailwind-variants'

export function HomepageHero({ className }: { className?: string }) {
    const [parallaxChat, parallaxControls, parallaxTextArea] = useParallaxTilt([0.2, 0.25, 0.2], 25)

    return (
        <div
            className={heroStyles({ className })}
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

const heroStyles = tv({
    base: [
        'relative h-[180px] w-[360px]',
        // dots overlay
        'after:absolute after:inset-[-75%] after:-z-10',
        'after:bg-[radial-gradient(var(--theme-info-border-field-hover)_1px,transparent_1px)]',
        'after:bg-size-[16px_16px]',
        'after:mask-[radial-gradient(ellipse_50%_50%_at_50%_50%,#000_30%,transparent_150%)]',
    ],
})

function ChatMessages() {
    return (
        <Card className='bg-base-raised/50 backdrop-blur-3xl w-[360px] h-[180px] shadow-xl'>
            <ChatDefault />
        </Card>
    )
}

function ChatReactionControls() {
    return (
        <Card className={reactionControlsStyles()}>
            <Button
                excludeFromTabOrder
                isIcon
                variant='tertiary'
            >
                <LucideClipboardCopy />
            </Button>
            <Button
                excludeFromTabOrder
                isIcon
                variant='tertiary'
            >
                <LucideThumbsUp />
            </Button>
            <Button
                excludeFromTabOrder
                isIcon
                variant='tertiary'
            >
                <LucideThumbsDown />
            </Button>
        </Card>
    )
}

const reactionControlsStyles = tv({
    base: [
        'flex w-min gap-2 p-1',
        'rounded-lg shadow-2xl',
        'bg-tint/50 backdrop-blur-3xl',
    ],
})

function ChatTextArea() {
    return (
        <Card className={textAreaStyles()}>
            <TextField
                aria-label='AI chat input'
                excludeFromTabOrder
                isReadOnly
            >
                <Input
                    className='p-0! mb-2'
                    isBorderless
                    placeholder='Ask anything...'
                />
            </TextField>
            <div className='flex gap-2'>
                <TagButton
                    className='bg-base-raised/20 w-6 px-1.5'
                    excludeFromTabOrder
                >
                    <LucidePlus />
                </TagButton>
                <TagButton
                    className='bg-base-raised/20 w-6 px-1.5'
                    excludeFromTabOrder
                >
                    <LucidePaperclip />
                </TagButton>
                <Button
                    className='size-6! ml-auto rounded-full'
                    excludeFromTabOrder
                    isIcon
                >
                    <LucideArrowUp />
                </Button>
            </div>
        </Card>
    )
}

const textAreaStyles = tv({
    base: [
        'w-full max-w-64 px-3 py-2',
        'rounded-2xl shadow-2xl',
        'bg-tint/50 backdrop-blur-sm',
    ],
})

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
