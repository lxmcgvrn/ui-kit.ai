import type { ReactNode } from 'react'

import { Card } from '../card/card'
import { Unpaged } from '../unpaged/unpaged'

interface ListProps {
    /** The {@linkcode Item}s, in a {@linkcode Card}. */
    children: ReactNode
}

/**
 * {@linkcode List} shows {@linkcode Item}s in a {@linkcode Card},
 * after an {@linkcode Unpaged}.
 */
export const List = ({ children }: ListProps) => (
    <Card>
        <Unpaged />
        {children}
    </Card>
)

export const Item = () => <li />
