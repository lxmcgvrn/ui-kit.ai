import type { SVGProps } from 'react'

import { LucideLoader2 } from 'lucide-react'
import { twMerge } from 'tailwind-variants'

export interface LoaderProps extends SVGProps<SVGSVGElement> {}

/**
 * {@linkcode Loader} is a spinning icon that shows something is still loading, at the size of the icons near it.
 */
export function Loader({ className, ...rest }: LoaderProps) {
    return (
        <LucideLoader2
            {...rest}
            className={twMerge('animate-spin', className)}
        />
    )
}
Loader.displayName = 'Loader'
