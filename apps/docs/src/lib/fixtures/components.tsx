import type { ComponentProps, HTMLAttributes } from 'react'

type Size = 'lg' | 'sm'

interface TypesAndDefaultsProps {
    /** @default 'lg' */
    both?: Size
    /** What it does. */
    described?: string
    destructured?: Size
    fromPackage?: ComponentProps<'i'>
    /** Like {@linkcode FunctionDeclaration}. */
    linked?: string
    nullable?: null | string
    renamed?: number
    required: string
    requiredOrUndefined: string | undefined
    returnsUndefined?: (value: string) => string | undefined
    /** @default 'sm' */
    tagged?: Size
}

export const Arrow = ({ size = 'sm' }: { size?: Size }) => <i>{size}</i>

/** A type it exports, unlike `Size`. */
export type Intent = 'error' | 'success'

export function FunctionDeclaration({ size = 'sm' }: { size?: Size }) {
    return <i>{size}</i>
}

export const Imported = (props: { intent?: Intent; size?: Size }) => (
    <i>
        {props.intent}
        {props.size}
    </i>
)

export const LargeOrSmall = (props: { size: 'large' | 'small' }) => <i>{props.size}</i>

export const MappedProps = (props: Record<'end' | 'start', string>) => <i>{props.end}</i>

export const NoProps = () => <i />

export const NotDestructured = (props: { size?: Size }) => <i>{props.size}</i>

export const ReactAttributes = (
    props: HTMLAttributes<HTMLElement> & { id?: string; own?: string }
) => <i {...props} />

export const Small = (props: { size: 'small' }) => <i>{props.size}</i>

// Declared by name, ignoring case, with required props among the optional ones.
export const Unsorted = (props: {
    Apple?: string
    apricot: string
    banana?: string
    cherry: string
    UNSTABLE_date?: string
}) => <i>{props.cherry}</i>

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

// Its type parameter is the type of a prop.
export const Generic = <TValue extends object = object>(props: { value: TValue }) => (
    <i>{String(props.value)}</i>
)
