import { useEffect, useState } from 'react'
import { tv } from 'tailwind-variants'

import { Loader } from '../loader/loader'

/* -------------------------------------------------------------------------------------------------
 * Avatar
 * -----------------------------------------------------------------------------------------------*/

export interface AvatarProps {
  /** Optional className */
  className?: string

  /** Renders a loading spinner in place of the avatar. */
  isLoading?: boolean

  /** Renders as initials when `src` is absent. Pass `name` or `src`. */
  name?: string

  /** A pixel value for the height and width of the avatar. */
  size?: number

  /** Image URL, remote or `data:`. Pass this when `name` is absent. */
  src?: string

  /** Controls the shape of the avatar. */
  variant?: 'circle' | 'square'
}

/** Renders an avatar, falling back to initials when there is no image. */
export function Avatar({ className, isLoading = false, name, src, variant = 'circle' }: AvatarProps) {
  const [imgSrc, setImgSrc] = useState(src)

  useEffect(() => {
    if (src == null) return

    const img = new Image()
    img.src = src
    img.onload = () => {
      setImgSrc(src)
    }
  }, [src])

  if (!isLoading && imgSrc != null) {
    return (
      <img
        alt='avatar'
        className={avatarStyles({ className, variant })}
        src={imgSrc}
      />
    )
  }

  return <div className={avatarStyles({ className, variant })}>{isLoading ? <Loader /> : getInitials(name)}</div>
}
Avatar.displayName = 'Avatar'

const avatarStyles = tv({
  base: 'bg-neutral-4 border-neutral-a4 flex size-12 shrink-0 items-center justify-center uppercase',
  variants: {
    variant: {
      circle: 'rounded-full',
      square: 'rounded-md',
    },
  },
})

/* -------------------------------------------------------------------------------------------------
 * Get initials
 * -----------------------------------------------------------------------------------------------*/

/**
 * Get the initials from a given name.
 * @example
 * getInitials("Foo") // "F"
 * getInitials("Foo Bar") // "FB"
 */
export function getInitials(name?: string) {
  if (name == null) return '?'

  const [first, last] = name.split(' ')

  if (first == null) return '?'
  if (last == null) return first[0]

  return `${first[0] ?? ''}${last[0] ?? ''}`
}
getInitials.displayName = 'getInitials'
