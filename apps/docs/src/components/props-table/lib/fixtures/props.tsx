import type { HTMLAttributes } from 'react'

type Size = 'lg' | 'sm'

interface TypesAndDefaultsProps {
    /** @default 'lg' */
    both?: Size
    /** What it does. */
    described?: string
    destructured?: Size
    nullable?: null | string
    renamed?: number
    required: string
    requiredOrUndefined: string | undefined
    returnsUndefined?: (value: string) => string | undefined
    /** @default 'sm' */
    tagged?: Size
}

export const Arrow = ({ size = 'sm' }: { size?: Size }) => <i>{size}</i>

export function FunctionDeclaration({ size = 'sm' }: { size?: Size }) {
    return <i>{size}</i>
}

export const LargeOrSmall = (props: { size: 'large' | 'small' }) => <i>{props.size}</i>

export const MappedProps = (props: Record<'end' | 'start', string>) => <i>{props.end}</i>

export const NoProps = () => <i />

export const NotDestructured = (props: { size?: Size }) => <i>{props.size}</i>

export const ReactAttributes = (
    props: HTMLAttributes<HTMLElement> & { id?: string; own?: string }
) => <i {...props} />

export const Small = (props: { size: 'small' }) => <i>{props.size}</i>

export const TypesAndDefaults = ({
    both = 'sm',
    destructured = 'sm',
    renamed: other = 1,
}: TypesAndDefaultsProps) => (
    <i>
        {both}
        {destructured}
        {other}
    </i>
)
