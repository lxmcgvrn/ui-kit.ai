import type { ReactElement } from 'react'

import { AnimatePresence, motion, MotionConfig, useIsPresent } from 'motion/react'
import { useState } from 'react'
import { twMerge } from 'tailwind-merge'

import { ICON_TRANSITION } from '../lib/motion'

export interface AnimatedIconContainerProps {
  /** The icon on show, or `null` for none. Change it and the swap animates. */
  children: null | ReactElement

  className?: string
}

/** Fades to and from nothing; scales and blurs between icons. */
const ICON_VARIANTS = {
  hidden: (isSwap: boolean) => (isSwap ? { filter: 'blur(1px)', opacity: 0, scale: 0.5 } : { opacity: 0 }),
  shown: { filter: 'blur(0px)', opacity: 1, scale: 1 },
}

interface Shown {
  /** The previous icon gave way to this one, rather than to nothing. */
  isSwap: boolean
  key: null | string
}

/** Animates between icons, in and out of the same cell, whenever its child changes. */
export function AnimatedIconContainer({ children: icon, className }: AnimatedIconContainerProps) {
  const key = icon == null ? null : getIconKey(icon)
  const [shown, setShown] = useState<Shown>({ isSwap: false, key })

  if (shown.key !== key) {
    setShown({ isSwap: shown.key != null && key != null, key })
  }

  // A leaving icon reads `custom` from here, so it knows whether one replaces it.
  return (
    <MotionConfig
      reducedMotion='user'
      transition={ICON_TRANSITION}
    >
      <div className={twMerge('inline-grid place-items-center', className)}>
        <AnimatePresence
          custom={shown.isSwap}
          initial={false}
        >
          {icon == null ? null : (
            <IconSlot
              isSwap={shown.isSwap}
              key={key}
            >
              {icon}
            </IconSlot>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}
AnimatedIconContainer.displayName = 'AnimatedIconContainer'

interface IconSlotProps {
  children: ReactElement
  isSwap: boolean
}

function IconSlot({ children, isSwap }: IconSlotProps) {
  const isPresent = useIsPresent()

  return (
    <motion.div
      animate='shown'
      aria-hidden={!isPresent || undefined}
      className='col-start-1 row-start-1'
      custom={isSwap}
      exit='hidden'
      initial='hidden'
      variants={ICON_VARIANTS}
    >
      {children}
    </motion.div>
  )
}
IconSlot.displayName = 'IconSlot'

const typeIds = new WeakMap<object, string>()
let typeCount = 0

/** A swap is a different element type, or the same type under a different key. */
function getIconKey(icon: ReactElement) {
  return `${getTypeId(icon.type)}:${icon.key ?? ''}`
}

function getTypeId(type: ReactElement['type']) {
  if (typeof type === 'string') return type
  let id = typeIds.get(type)
  if (id == null) {
    typeCount += 1
    id = String(typeCount)
    typeIds.set(type, id)
  }
  return id
}
