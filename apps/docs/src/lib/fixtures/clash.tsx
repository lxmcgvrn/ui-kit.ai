/** Has the name of the DOM's `Element`. */
export interface Element {
    name: string
}

export const Clash = (props: { mine: Element; theirs: globalThis.Element }) => (
    <i>
        {props.mine.name}
        {props.theirs.id}
    </i>
)
