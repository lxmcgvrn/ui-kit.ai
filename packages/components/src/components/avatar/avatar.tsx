'use client'

import type { ForwardedRef } from 'react'

import { useState } from 'react'
import { tv } from 'tailwind-variants'

import { Loader } from '../loader/loader'

export interface AvatarProps {
    /**
     * The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element.
     */
    className?: string

    /**
     * Whether to show a loader in place of the picture or initials.
     */
    isLoading?: boolean
    /**
     * The person's name. Without a picture, the avatar shows its initials, or `?` without a name.
     */
    name?: string
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLDivElement>
    /**
     * The URL of the person's picture, such as a remote or data URL.
     */
    src?: string
    /**
     * The avatar's shape.
     */
    variant?: 'circle' | 'square'
}

/**
 * {@linkcode Avatar} shows a person's picture, or the initials of their name when there's no picture to show.
 */
export function Avatar({ className, isLoading, name, ref, src, variant = 'circle' }: AvatarProps) {
    const [failedSrc, setFailedSrc] = useState<string>()

    const picture =
        src == null || src === failedSrc ? (
            getInitials(name)
        ) : (
            <img
                alt={name ?? 'avatar'}
                className='size-full object-cover'
                onError={() => {
                    setFailedSrc(src)
                }}
                ref={replayEvents}
                src={src}
            />
        )

    return (
        <div
            className={avatarStyles({ className, variant })}
            ref={ref}
        >
            {isLoading === true ? <Loader /> : picture}
        </div>
    )
}
Avatar.displayName = 'Avatar'

/**
 * The first letters of a name's first two words, or `?` without a name.
 */
function getInitials(name = '?') {
    return name
        .split(' ', 2)
        .map((word) => word.charAt(0))
        .join('')
}

/**
 * Sets a picture's `src` again if it finished before React hydrated it, as React misses its `error` event.
 */
function replayEvents(img: HTMLImageElement | null) {
    const src = img?.getAttribute('src')
    if (img?.complete === true && src != null) {
        img.src = src
    }
}

const avatarStyles = tv({
    base: [
        'bg-tint-hi-contrast border-lo-contrast size-12 shrink-0 overflow-hidden uppercase',
        'flex items-center justify-center',
    ],
    variants: {
        variant: {
            circle: 'rounded-full',
            square: 'rounded-md',
        },
    },
})
