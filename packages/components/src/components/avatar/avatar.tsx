'use client'

import { useEffect, useState } from 'react'
import { tv } from 'tailwind-variants'

import { Loader } from '../loader/loader'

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

const avatarStyles = tv({
    base: `accent bg-tint border-default color-tint-fg text-md flex size-12 shrink-0 items-center
    justify-center uppercase`,
    variants: {
        variant: {
            circle: 'rounded-full',
            square: 'rounded-md',
        },
    },
})

/**
 * A person's picture, or their initials when there's no picture.
 */
export function Avatar({
    className,
    isLoading,
    name,
    src,
    variant = 'circle',
}: {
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
     * A pixel value for the height and width of the avatar.
     */
    size?: number
    /**
     * The URL of the person's picture, such as a remote or data URL.
     */
    src?: string
    /**
     * The avatar's shape.
     */
    variant?: 'circle' | 'square'
}) {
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

    if (isLoading === true) {
        return (
            <div
                className={avatarStyles({
                    className,
                    variant,
                })}
            >
                <Loader />
            </div>
        )
    }

    if (img_src != null) {
        return (
            <img
                alt='avatar'
                className={avatarStyles({
                    className,
                    variant,
                })}
                src={img_src}
            />
        )
    }

    if (initials == null) {
        return (
            <div
                className={avatarStyles({
                    className,
                    variant,
                })}
            />
        )
    }

    return (
        <div
            className={avatarStyles({
                className,
                variant,
            })}
        >
            {initials}
        </div>
    )
}
Avatar.displayName = 'Avatar'
