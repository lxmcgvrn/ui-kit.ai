import type { ReactNode } from 'react'

import { IconCheck, IconX } from '@tabler/icons-react'
import { isValidElement } from 'react'

/** Something to do, marked with a check. */
export function Do({ children }: { children: ReactNode }) {
    return (
        <Guideline
            icon={<IconCheck />}
            intent='success'
            label='Do'
        >
            {children}
        </Guideline>
    )
}

/** Something not to do, marked with a cross. */
export function Dont({ children }: { children: ReactNode }) {
    return (
        <Guideline
            icon={<IconX />}
            intent='error'
            label="Don't"
        >
            {children}
        </Guideline>
    )
}

/** A page's dos and don'ts, under its "Usage guidelines". */
export function Guidelines({ children }: { children: ReactNode }) {
    return <ul className='my-4 flex flex-col gap-2'>{children}</ul>
}

/** The icon carries the color, and the label the meaning, so the Markdown copy keeps only the label. */
function Guideline({
    children,
    icon,
    intent,
    label,
}: {
    children: ReactNode
    icon: ReactNode
    intent: 'error' | 'success'
    label: string
}) {
    return (
        <li className='flex items-start gap-2'>
            <span
                aria-hidden
                className={`${intent} text-lo-contrast flex h-lh shrink-0 items-center [&_svg]:size-4`}
                data-no-markdown
            >
                {icon}
            </span>
            <span>
                <strong>{label}:</strong> {unwrap(children)}
            </span>
        </li>
    )
}

/** MDX puts an item that spans lines in the source in a paragraph, which would push it below its label. */
function unwrap(children: ReactNode): ReactNode {
    if (isValidElement<{ children: ReactNode }>(children) && children.type === 'p') {
        return children.props.children
    }
    return children
}
