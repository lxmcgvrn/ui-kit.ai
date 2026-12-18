import type { SVGProps } from 'react'

import { Loader2 } from 'lucide-react'
import { twMerge } from 'tailwind-merge'

export interface LoaderProps extends SVGProps<SVGSVGElement> {}

/**
 * A spinning icon that shows something is loading.
 */
export function Loader({ className, ...rest }: LoaderProps) {
    return (
        <Loader2
            {...rest}
            className={twMerge('animate-spin', className)}
        />
    )
}
Loader.displayName = 'Loader'
