import type { ReactNode } from 'react'

import { LucideApple, LucideBanana, LucideCarrot, LucideLeafyGreen } from 'lucide-react'

/** A leaf, structurally what the library's listbox and menu items accept. */
export interface MockOption {
  icon?: ReactNode
  id: string
  textValue: string
}

export type MockOptionsSchema = MockOption | MockOptionsSection

/** A group of leaves; the library's section schema, structurally. */
export interface MockOptionsSection {
  id: string
  items: MockOption[]
  textValue: string
}

interface Options {
  withIcon?: boolean
  withSections?: boolean
}

const getItems = ({ withIcon }: Options) => ({
  apple: {
    icon: withIcon === true ? <LucideApple /> : undefined,
    id: 'apple',
    textValue: 'Apple',
  },
  banana: {
    icon: withIcon === true ? <LucideBanana /> : undefined,
    id: 'banana',
    textValue: 'Banana',
  },
  carrot: {
    icon: withIcon === true ? <LucideCarrot /> : undefined,
    id: 'carrot',
    textValue: 'Carrot',
  },
  spinach: {
    icon: withIcon === true ? <LucideLeafyGreen /> : undefined,
    id: 'spinach',
    textValue: 'Spinach',
  },
})

export function getMockOptions(options: Options = {}): MockOptionsSchema[] {
  const { apple, banana, carrot, spinach } = getItems(options)

  return options.withSections === true
    ? [
        {
          id: 'fruits',
          items: [banana, apple],
          textValue: 'Fruits',
        },
        {
          id: 'vegetables',
          items: [carrot, spinach],
          textValue: 'Vegetables',
        },
      ]
    : [apple, banana, carrot, spinach]
}
