'use client'

import type { ForwardedRef } from 'react'

import { useEffect, useState } from 'react'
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
    const initials: string | undefined = getInitials(name)

    const [img_src, setImgSrc] = useState(src)

    useEffect(() => {
        if (src != null) {
            const img = new Image()
            img.src = src
            img.onload = () => {
                setImgSrc(src)
            }
        }
    }, [src])

    const picture =
        src == null || img_src == null ? (
            initials
        ) : (
            <img
                alt={name ?? 'avatar'}
                className='size-full'
                src={img_src}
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

const avatarStyles = tv({
    base: [
        'bg-tint border-default size-12 shrink-0 overflow-hidden uppercase',
        'flex items-center justify-center',
    ],
    variants: {
        variant: {
            circle: 'rounded-full',
            square: 'rounded-md',
        },
    },
})

/**
 * The initials of a name: the first letters of its first two words, or `?` without a name.
 * @example getInitials('Ada Lovelace') // 'AL'
 */
export function getInitials(name?: string) {
    if (name == null) {
        return '?'
    }

    const [first, last] = name.split(' ')

    if (first == null) {
        return '?'
    }
    if (last == null) {
        return first[0]
    }
    return `${first[0]}${last[0]}`
}
getInitials.displayName = 'getInitials'
